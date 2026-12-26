import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import CodeEditor from "../components/CodeEditor";
import { runPythonCode } from "../utils/pyodide";
import { vibrate } from "../utils/feedback";

interface Snippet {
  id: string;
  title: string;
  code: string;
  savedAt: number;
}

const DRAFT_KEY = "pyquest-my-python-draft";
const SNIPPETS_KEY = "pyquest-my-python-snippets";
const MAX_SNIPPETS = 20;

const TEMPLATES = [
  {
    label: "Hello",
    code: `# My first Python program
name = "Android"
print(f"Hello, {name}!")
for i in range(1, 4):
    print("Python is fun ×", i)
`,
  },
  {
    label: "Fibonacci",
    code: `# Fibonacci numbers
a, b = 0, 1
for _ in range(10):
    print(a, end=" ")
    a, b = b, a + b
print()
`,
  },
  {
    label: "List comp",
    code: `# Squares of even numbers
numbers = range(1, 11)
squares = [n * n for n in numbers if n % 2 == 0]
print(squares)
print("Sum:", sum(squares))
`,
  },
  {
    label: "Class",
    code: `# A small class example
class Pet:
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound

    def speak(self):
        return f"{self.name} says {self.sound}!"

cat = Pet("Mochi", "meow")
print(cat.speak())
`,
  },
  {
    label: "FizzBuzz",
    code: `# Classic FizzBuzz
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
`,
  },
];

function readDraft(): string {
  try {
    return localStorage.getItem(DRAFT_KEY) ?? TEMPLATES[0].code;
  } catch {
    return TEMPLATES[0].code;
  }
}

function readSnippets(): Snippet[] {
  try {
    const raw = localStorage.getItem(SNIPPETS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (s): s is Snippet =>
        Boolean(s) &&
        typeof s === "object" &&
        typeof (s as Snippet).id === "string" &&
        typeof (s as Snippet).title === "string" &&
        typeof (s as Snippet).code === "string",
    );
  } catch {
    return [];
  }
}

function titleFromCode(code: string): string {
  const first = code
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line.length > 0);
  if (!first) return "Untitled snippet";
  return first.replace(/^#\s*/, "").slice(0, 40) || "Untitled snippet";
}

export function Playground() {
  const [code, setCode] = useState(readDraft);
  const [snippets, setSnippets] = useState<Snippet[]>(readSnippets);
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, code);
    } catch {
      // Storage can be unavailable in private mode; the editor still works.
    }
  }, [code]);

  useEffect(() => {
    try {
      localStorage.setItem(SNIPPETS_KEY, JSON.stringify(snippets));
    } catch {
      // Ignore storage failures; snippets remain in memory for this session.
    }
  }, [snippets]);

  useEffect(() => {
    if (!savedFlash) return;
    const timer = setTimeout(() => setSavedFlash(false), 1600);
    return () => clearTimeout(timer);
  }, [savedFlash]);

  const lineCount = useMemo(() => code.split("\n").length, [code]);

  const handleRun = async () => {
    if (running || !code.trim()) return;
    setRunning(true);
    setError(null);
    setOutput(null);
    setElapsed(null);
    const start = performance.now();
    const result = await runPythonCode(code);
    setElapsed(Math.round(performance.now() - start));
    setOutput(result.output);
    setError(result.error);
    if (!result.error) vibrate(10);
    setRunning(false);
  };

  const handleSave = () => {
    if (!code.trim()) return;
    if (snippets.some((s) => s.code === code)) {
      setSavedFlash(true);
      return;
    }
    const snippet: Snippet = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      title: titleFromCode(code),
      code,
      savedAt: Date.now(),
    };
    setSnippets((prev) => [snippet, ...prev].slice(0, MAX_SNIPPETS));
    setSavedFlash(true);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my_python.py";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Your workspace"
        title="My Python"
        subtitle="Write, run and keep your own Python code on the phone. Your draft and snippets stay saved on this device."
      />

      <div className="panel-stack">
        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Start from an example</h2>
            <span className="section-note">Tap to load</span>
          </div>
          <div className="template-row">
            {TEMPLATES.map((t) => (
              <button
                key={t.label}
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setCode(t.code);
                  setOutput(null);
                  setError(null);
                  setElapsed(null);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Editor</h2>
            <span className="section-note">
              {lineCount} {lineCount === 1 ? "line" : "lines"} · {code.length}{" "}
              chars
            </span>
          </div>
          <CodeEditor
            code={code}
            onChange={setCode}
            minHeight="260px"
            ariaLabel="My Python code editor"
          />
          <div className="challenge-actions" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleRun}
              disabled={running || !code.trim()}
            >
              <Icon name={running ? "clock" : "play"} size={15} />
              {running ? "Running…" : "Run code"}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleSave}
              disabled={!code.trim()}
            >
              <Icon name={savedFlash ? "check" : "star"} size={15} />
              {savedFlash ? "Saved" : "Save snippet"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleDownload}
              disabled={!code.trim()}
            >
              <Icon name="download" size={15} />
              .py
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setCode("");
                setOutput(null);
                setError(null);
                setElapsed(null);
              }}
            >
              <Icon name="reset" size={15} />
              Clear
            </button>
          </div>
          <p className="setting-help" style={{ marginTop: 10 }}>
            Python runs locally in your browser with Pyodide. The first run
            downloads the runtime (about 10 MB), so it needs an internet
            connection once.
          </p>
        </section>

        <div aria-live="polite">
          {error ? (
            <div className="output-block is-error" role="alert">
              <p className="output-label">
                Error{elapsed !== null ? ` · ${elapsed} ms` : ""}
              </p>
              <pre>{error}</pre>
            </div>
          ) : output !== null ? (
            <div className="output-block">
              <p className="output-label">
                Output{elapsed !== null ? ` · ${elapsed} ms` : ""}
              </p>
              <pre>{output || "(no output)"}</pre>
            </div>
          ) : (
            <div className="output-block">
              <p className="output-label">Output</p>
              <pre>Run your code to see the output here.</pre>
            </div>
          )}
        </div>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Saved snippets</h2>
            <span className="section-note">
              {snippets.length}/{MAX_SNIPPETS} saved on this device
            </span>
          </div>
          {snippets.length === 0 ? (
            <p className="chart-empty">
              No snippets yet. Write some code and tap “Save snippet” to keep it
              here.
            </p>
          ) : (
            <div className="snippet-list">
              {snippets.map((s) => (
                <div key={s.id} className="snippet-row">
                  <button
                    type="button"
                    className="snippet-open"
                    onClick={() => {
                      setCode(s.code);
                      setOutput(null);
                      setError(null);
                      setElapsed(null);
                    }}
                  >
                    <span className="snippet-title">{s.title}</span>
                    <span className="snippet-meta">
                      {s.code.split("\n").length} lines ·{" "}
                      {new Date(s.savedAt).toLocaleDateString()}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost snippet-delete"
                    aria-label={`Delete snippet ${s.title}`}
                    onClick={() =>
                      setSnippets((prev) =>
                        prev.filter((item) => item.id !== s.id),
                      )
                    }
                  >
                    <Icon name="x" size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
