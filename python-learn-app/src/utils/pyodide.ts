let pyodideInstance: any = null;
let loadPromise: Promise<void> | null = null;

export async function loadPyodide(): Promise<void> {
  if (pyodideInstance) return;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    try {
      await loadScript(
        "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js",
      );
      pyodideInstance = await (globalThis as any).loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/",
      });
    } catch (err) {
      loadPromise = null;
      throw err;
    }
  })();

  return loadPromise;
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
}

export function isReady(): boolean {
  return pyodideInstance !== null;
}

export async function runPythonCode(
  code: string,
): Promise<{ output: string; error: string | null }> {
  if (!pyodideInstance) {
    try {
      await loadPyodide();
    } catch (err: any) {
      return {
        output: "",
        error: `Could not load Python runtime. Check your connection and try again. (${err?.message || String(err)})`,
      };
    }
  }
  if (!pyodideInstance) {
    return {
      output: "",
      error: "Pyodide not loaded. Call loadPyodide() first.",
    };
  }

  try {
    const result = await pyodideInstance.runPythonAsync(`
import sys
from io import StringIO

sys.stdout = StringIO()
sys.stderr = StringIO()

try:
    exec(${JSON.stringify(code)})
except Exception as e:
    import traceback
    print(traceback.format_exc(), file=sys.stderr)

_output = sys.stdout.getvalue()
_error = sys.stderr.getvalue()
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
(_output, _error)
`);
    const output: string = result.get(0) || "";
    const error: string | null = result.get(1) || null;
    return { output, error };
  } catch (err: any) {
    return { output: "", error: err?.message || String(err) };
  }
}
