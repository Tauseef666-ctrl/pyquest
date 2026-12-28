import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CodeEditor from "./CodeEditor";
import Icon from "./Icon";
import { Button } from "./ui";
import {
  loadPyodideRuntime,
  normalizeOutput,
  runPythonCode,
  useRuntimeStatus,
  type RunResult,
} from "../utils/pyodide";

export interface PythonRunnerProps {
  code: string;
  onChange?: (value: string) => void;
  stdin?: string;
  onStdinChange?: (value: string) => void;
  expectedOutput?: string;
  hideInput?: boolean;
  readOnly?: boolean;
  minHeight?: string;
  onResult?: (result: RunResult, matched: boolean) => void;
  runLabel?: string;
  showExpected?: boolean;
  ariaLabel?: string;
}

export default function PythonRunner({
  code,
  onChange,
  stdin = "",
  onStdinChange,
  expectedOutput,
  hideInput = false,
  readOnly = false,
  minHeight = "220px",
  onResult,
  runLabel = "Run code",
  showExpected = false,
  ariaLabel = "Python code editor",
}: PythonRunnerProps) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showStdin, setShowStdin] = useState(false);
  const status = useRuntimeStatus((s) => s.status);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  // Warm the runtime when a runner mounts so the first Run is quick.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadPyodideRuntime().catch(() => undefined);
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  const matched =
    result !== null &&
    result.error === null &&
    expectedOutput !== undefined &&
    normalizeOutput(result.output) === normalizeOutput(expectedOutput);

  async function run() {
    if (running) return;
    setRunning(true);
    setCopied(false);
    try {
      const res = await runPythonCode(code, stdin);
      setResult(res);
      const ok =
        res.error === null &&
        (expectedOutput === undefined ||
          normalizeOutput(res.output) === normalizeOutput(expectedOutput));
      onResultRef.current?.(res, ok);
    } finally {
      setRunning(false);
    }
  }

  const outputText = result
    ? result.error
      ? result.output
        ? `${result.output}\n${result.error}`
        : result.error
      : result.output
    : "";

  async function copyOutput() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  }

  async function shareOutput() {
    if (!result || !navigator.share) return;
    try {
      await navigator.share({ title: "PyQuest output", text: outputText });
    } catch {
      // user dismissed the share sheet
    }
  }

  const hasStdin = stdin.length > 0;

  return (
    <div className="runner">
      <div className="runner-editor">
        <CodeEditor
          code={code}
          onChange={onChange}
          readOnly={readOnly}
          minHeight={minHeight}
          ariaLabel={ariaLabel}
          onRun={() => void run()}
        />
      </div>

      {!hideInput && (
        <div className="runner-stdin">
          <button
            type="button"
            className="stdin-toggle"
            onClick={() => setShowStdin((v) => !v)}
            aria-expanded={showStdin || hasStdin}
          >
            <Icon name={showStdin ? "chevronDown" : "chevronRight"} size={14} />
            Program input (stdin)
            {hasStdin && <span className="stdin-dot" aria-label="has input" />}
          </button>
          {(showStdin || hasStdin) && (
            <textarea
              className="stdin-input"
              value={stdin}
              onChange={(e) => onStdinChange?.(e.target.value)}
              placeholder={
                "One value per line for input() calls\nExample:\nAda\n42"
              }
              aria-label="Program input, one value per line"
              rows={Math.min(5, Math.max(2, stdin.split("\n").length))}
              spellCheck={false}
            />
          )}
        </div>
      )}

      <div className="runner-bar">
        <Button
          variant="primary"
          icon={running ? undefined : "play"}
          loading={running}
          onClick={() => void run()}
          title="Ctrl / Cmd + Enter"
        >
          {running ? "Running…" : runLabel}
        </Button>
        <span className="runner-hint">
          <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Enter</kbd>
        </span>
        <span className={`runtime-badge runtime-${status}`}>
          <span className="runtime-dot" />
          {status === "ready"
            ? "Python 3.12 ready"
            : status === "loading"
              ? "Loading Python…"
              : status === "error"
                ? "Runtime error"
                : "Python 3.12"}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {showExpected && expectedOutput !== undefined && !result && (
          <motion.div
            key="expected"
            className="runner-output expected-output"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="output-head">
              <span className="output-title">
                <Icon name="target" size={14} /> Expected output
              </span>
            </div>
            <pre>{expectedOutput}</pre>
          </motion.div>
        )}

        {result && (
          <motion.div
            key="result"
            className={`runner-output ${result.error ? "has-error" : matched ? "is-match" : ""}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="output-head">
              <span className="output-title">
                <Icon
                  name={result.error ? "alert" : matched ? "check" : "terminal"}
                  size={14}
                />
                {result.error
                  ? "Runtime error"
                  : matched
                    ? "Output matched"
                    : "Output"}
                <span className="output-time">{result.durationMs} ms</span>
              </span>
              <span className="output-actions">
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => void copyOutput()}
                >
                  <Icon name={copied ? "check" : "copy"} size={13} />
                  {copied ? "Copied" : "Copy"}
                </button>
                {typeof navigator.share === "function" && (
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => void shareOutput()}
                  >
                    <Icon name="share" size={13} />
                    Share
                  </button>
                )}
              </span>
            </div>
            {result.output && <pre>{result.output}</pre>}
            {result.error && <pre className="stderr-text">{result.error}</pre>}
            {!result.output && !result.error && (
              <pre className="muted-output">(no output)</pre>
            )}
            {showExpected &&
              expectedOutput !== undefined &&
              !matched &&
              !result.error && (
                <div className="expected-compare">
                  <span>Expected</span>
                  <pre>{expectedOutput}</pre>
                </div>
              )}
            {matched && (
              <motion.div
                className="match-banner"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <Icon name="sparkles" size={15} /> Exact output match — well
                done!
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
