// Offline Python runtime: loads the vendored Pyodide build from the app's own origin.
// No CDN requests — everything is served from local files.
import { create } from "zustand";

export type RuntimeStatus = "idle" | "loading" | "ready" | "error";

interface RuntimeState {
  status: RuntimeStatus;
  error: string | null;
}

export const useRuntimeStatus = create<RuntimeState>()(() => ({
  status: "idle",
  error: null,
}));

type Pyodide = {
  runPython: (code: string) => unknown;
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackage: (names: string | string[]) => Promise<unknown>;
  setStdout: (opts: {
    batched?: (text: string) => void;
    isatty?: boolean;
  }) => void;
  setStderr: (opts: {
    batched?: (text: string) => void;
    isatty?: boolean;
  }) => void;
  setStdin: (opts: {
    stdin?: () => string | null | undefined;
    error?: boolean;
    isatty?: boolean;
  }) => void;
  globals: { set: (name: string, value: unknown) => void };
};

let pyodide: Pyodide | null = null;
let loadPromise: Promise<void> | null = null;
let sqlitePromise: Promise<void> | null = null;
const runtime = useRuntimeStatus;

/**
 * Pyodide runs JS→Python calls inside its WebLoop, which blocks asyncio.run().
 * We install a tiny synchronous virtual-time loop as the event loop policy and
 * clear the outer running loop before user code executes. Pure asyncio code
 * (sleep, gather, wait_for, queues, tasks) then works deterministically with
 * instant sleeps — ideal for lessons.
 */
const PRELUDE = `
import asyncio, heapq

class _PyQuestLoop(asyncio.BaseEventLoop):
    def __init__(self):
        self._vtime = 0.0
        super().__init__()

    def time(self):
        return self._vtime

    def _run_once(self):
        while self._scheduled and self._scheduled[0]._cancelled:
            handle = heapq.heappop(self._scheduled)
            handle._scheduled = False
        if not self._ready and not self._stopping:
            if not self._scheduled:
                self._stopping = True
                return
            self._vtime = max(self._vtime, self._scheduled[0]._when)
        end_time = self.time() + self._clock_resolution
        while self._scheduled:
            handle = self._scheduled[0]
            if handle._when >= end_time:
                break
            handle = heapq.heappop(self._scheduled)
            handle._scheduled = False
            self._ready.append(handle)
        ntodo = len(self._ready)
        for _ in range(ntodo):
            handle = self._ready.popleft()
            if handle._cancelled:
                continue
            handle._run()

class _PyQuestPolicy(asyncio.DefaultEventLoopPolicy):
    def new_event_loop(self):
        return _PyQuestLoop()

asyncio.set_event_loop_policy(_PyQuestPolicy())
`;

const RUNNER = `
import asyncio as _pq_asyncio
_pq_loop = _pq_asyncio.events._get_running_loop()
_pq_asyncio.events._set_running_loop(None)
try:
    exec(compile(__pyquest_code__, "<program>", "exec"), {"__name__": "__main__"})
finally:
    _pq_asyncio.events._set_running_loop(_pq_loop)
`;

function pyodideBase(): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : `${base}/`}pyodide/`;
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-pyquest-pyodide]",
    );
    if (existing) {
      if ((globalThis as { loadPyodide?: unknown }).loadPyodide) resolve();
      else {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener(
          "error",
          () => reject(new Error("Failed to load Python runtime")),
          { once: true },
        );
      }
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.pyquestPyodide = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

export function isRuntimeReady(): boolean {
  return pyodide !== null;
}

export async function loadPyodideRuntime(): Promise<Pyodide> {
  if (pyodide) return pyodide;
  if (loadPromise) {
    await loadPromise;
    return pyodide as unknown as Pyodide;
  }
  runtime.setState({ status: "loading", error: null });
  loadPromise = (async () => {
    try {
      const base = pyodideBase();
      await loadScript(`${base}pyodide.js`);
      const loader = (
        globalThis as {
          loadPyodide?: (opts: { indexURL: string }) => Promise<Pyodide>;
        }
      ).loadPyodide;
      if (!loader)
        throw new Error(
          "Python runtime script loaded but loadPyodide() is missing.",
        );
      const py = await loader({ indexURL: base });
      py.runPython(PRELUDE);
      pyodide = py;
      runtime.setState({ status: "ready", error: null });
    } catch (err) {
      loadPromise = null;
      runtime.setState({
        status: "error",
        error: err instanceof Error ? err.message : String(err),
      });
      throw err;
    }
  })();
  await loadPromise;
  return pyodide as unknown as Pyodide;
}

/** sqlite3 ships as a separate Pyodide package zip (vendored next to the runtime). */
async function ensureSqlite(): Promise<void> {
  if (!pyodide) return;
  if (!sqlitePromise) {
    sqlitePromise = pyodide
      .loadPackage("sqlite3")
      .then(() => undefined)
      .catch(() => {
        sqlitePromise = null;
      });
  }
  await sqlitePromise;
}

/** Strip Pyodide-internal frames from a traceback so learners see their own code. */
export function cleanTraceback(raw: string): string {
  const lines = raw.split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const internal =
      /^\s*File ".*(\/lib\/python|python\d+\.zip|pyodide|_pyodide|importlib|asyncio\/base_events|asyncio\/runners)/.test(
        line,
      ) ||
      /^\s*File "<exec>"/.test(line) ||
      (/^\s*File "<program>", line 5, in <module>/.test(line) && i <= 3);
    if (internal) {
      let j = i + 1;
      while (
        j < lines.length &&
        /^\s{4,}/.test(lines[j]) &&
        !/^\s{2,}File "/.test(lines[j])
      )
        j++;
      i = j - 1;
      continue;
    }
    if (/^\s*await (CodeRunner|eval_code)/.test(line)) continue;
    if (/RuntimeWarning: coroutine .* was never awaited/.test(line)) continue;
    if (/RuntimeWarning: Enable tracemalloc/.test(line)) continue;
    out.push(line);
  }
  let text = out
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  // Trim the leading runner wrapper frame if it survived.
  text = text.replace(
    /^Traceback \(most recent call last\):\n\s*File "<program>", line \d+, in <module>\n\s*\^\^\^\^\^\^\n/,
    "Traceback (most recent call last):\n",
  );
  return text;
}

export interface RunResult {
  output: string;
  error: string | null;
  durationMs: number;
}

export async function runPythonCode(
  code: string,
  stdin = "",
): Promise<RunResult> {
  const started = performance.now();
  let py: Pyodide;
  try {
    py = await loadPyodideRuntime();
  } catch (err) {
    return {
      output: "",
      error: `Python runtime could not be loaded. ${err instanceof Error ? err.message : String(err)}`,
      durationMs: Math.round(performance.now() - started),
    };
  }

  if (/\bimport\s+sqlite3\b|\bfrom\s+sqlite3\b/.test(code)) {
    await ensureSqlite();
  }

  const stdout: string[] = [];
  const stderr: string[] = [];
  const stdinLines = stdin.replace(/\r\n/g, "\n").split("\n");
  if (stdinLines.length > 0 && stdinLines[stdinLines.length - 1] === "")
    stdinLines.pop();
  let stdinIndex = 0;

  // Flush any partial line left over from a previous run (e.g. an input() prompt)
  // into the discarded previous handlers before installing fresh ones.
  try {
    py.runPython(
      "import sys as _pq_sys\nfor _pq_s in (_pq_sys.stdout, _pq_sys.stderr):\n    _pq_f = getattr(_pq_s, 'flush', None)\n    if _pq_f: _pq_f()",
    );
  } catch {
    // ignore flush failures
  }
  py.setStdout({ batched: (text) => stdout.push(text) });
  py.setStderr({ batched: (text) => stderr.push(text) });
  py.setStdin({
    stdin: () => {
      if (stdinIndex < stdinLines.length)
        return `${stdinLines[stdinIndex++]}\n`;
      return null;
    },
    error: false,
  });

  let error: string | null = null;
  try {
    py.globals.set("__pyquest_code__", code);
    py.runPython(RUNNER);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    error = cleanTraceback(message);
    if (error.includes("EOFError") && stdinLines.length === 0) {
      error +=
        "\n\nHint: this program calls input(). Add one value per line in the Input box, then run again.";
    }
  } finally {
    try {
      // Flush partial output (e.g. a prompt without a newline) into this run's buffers.
      py.runPython(
        "import sys as _pq_sys\nfor _pq_s in (_pq_sys.stdout, _pq_sys.stderr):\n    _pq_f = getattr(_pq_s, 'flush', None)\n    if _pq_f: _pq_f()",
      );
    } catch {
      // ignore flush failures
    }
    try {
      py.globals.set("__pyquest_code__", "");
    } catch {
      // ignore cleanup failures
    }
  }

  // Each batched callback receives lines; join with newlines.
  const stdoutText = stdout.join("\n");
  const stderrText = stderr.join("\n").trim();
  let output = stdoutText;
  if (stderrText) {
    if (error) {
      const lastStderr = stderrText.split("\n").pop() ?? "";
      if (lastStderr && !error.includes(lastStderr))
        error = `${error}\n${stderrText}`;
    } else {
      output = output ? `${output}\n${stderrText}` : stderrText;
    }
  }
  return { output, error, durationMs: Math.round(performance.now() - started) };
}

/** Normalise output for comparisons against expected challenge output. */
export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+$/gm, "")
    .trim();
}

/** Reset runtime state (used by tests). */
export function __resetRuntimeForTests(): void {
  pyodide = null;
  loadPromise = null;
  sqlitePromise = null;
  runtime.setState({ status: "idle", error: null });
}
