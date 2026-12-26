import { useEffect, useRef, useState } from "react";
import CodeEditor from "./CodeEditor";
import Icon from "./Icon";
import { playSuccessSound, vibrate } from "../utils/feedback";

export interface Challenge {
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
  difficulty: "easy" | "medium" | "hard";
}

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
  onRun: (code: string) => Promise<{ output: string; error: string | null }>;
  onComplete: () => void;
  completed?: boolean;
}

function normalizeOutput(text: string): string {
  return text.replace(/\r\n/g, "\n").trim();
}

export default function ChallengeCard({
  challenge,
  index,
  onRun,
  onComplete,
  completed = false,
}: ChallengeCardProps) {
  const [code, setCode] = useState(challenge.starterCode);
  const [hintIndex, setHintIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(completed);
  const completedRef = useRef(completed);

  useEffect(() => {
    if (completed && !completedRef.current) {
      completedRef.current = true;
      setDone(true);
    }
  }, [completed]);

  const markComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setDone(true);
    playSuccessSound();
    vibrate([12, 40, 18]);
    onComplete();
  };

  const handleRun = async () => {
    if (running || !code.trim()) return;
    setRunning(true);
    setError(null);
    setOutput(null);
    setAttempts((a) => a + 1);
    try {
      const result = await onRun(code);
      setOutput(result.output);
      setError(result.error);
      const expected = normalizeOutput(challenge.expectedOutput);
      if (
        !result.error &&
        expected.length > 0 &&
        normalizeOutput(result.output) === expected
      ) {
        markComplete();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  };

  const handleReset = () => {
    setCode(challenge.starterCode);
    setOutput(null);
    setError(null);
    setAttempts(0);
    setHintIndex(0);
  };

  const canMarkComplete = !done && attempts > 0 && error === null;

  return (
    <section className="card challenge-card">
      <div className="challenge-head">
        <span className="challenge-index">Challenge #{index + 1}</span>
        <div className="challenge-tags">
          {done && (
            <span className="tag tag-accent">
              <Icon name="check" size={12} />
              Completed
            </span>
          )}
          <span className={`difficulty ${challenge.difficulty}`}>
            {challenge.difficulty}
          </span>
        </div>
      </div>

      <p className="challenge-prompt">{challenge.prompt}</p>

      {challenge.expectedOutput && (
        <div className="spec-box">
          <p className="spec-label">Expected output</p>
          <pre className="expected-output">{challenge.expectedOutput}</pre>
        </div>
      )}

      <CodeEditor
        code={code}
        onChange={setCode}
        minHeight="150px"
        ariaLabel={`Challenge ${index + 1} code editor`}
      />

      <div className="challenge-actions">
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
          className="btn btn-secondary"
          onClick={handleReset}
        >
          <Icon name="reset" size={15} />
          Reset
        </button>
        {challenge.hints.length > 0 && hintIndex < challenge.hints.length && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              setHintIndex((i) => Math.min(i + 1, challenge.hints.length))
            }
          >
            <Icon name="bulb" size={15} />
            Hint ({hintIndex}/{challenge.hints.length})
          </button>
        )}
        {canMarkComplete && (
          <button
            type="button"
            className="btn btn-secondary push-right"
            onClick={markComplete}
          >
            <Icon name="check" size={15} />
            Mark complete
          </button>
        )}
      </div>

      {hintIndex > 0 && (
        <div className="hint-list">
          {challenge.hints.slice(0, hintIndex).map((hint, i) => (
            <div key={i} className="hint-box">
              <Icon name="bulb" size={15} />
              <p>
                <strong>Hint {i + 1}:</strong> {hint}
              </p>
            </div>
          ))}
        </div>
      )}

      <div aria-live="polite">
        {error && (
          <div className="output-block is-error" role="alert">
            <p className="output-label">Error</p>
            <pre>{error}</pre>
          </div>
        )}
        {output !== null && (
          <div className="output-block">
            <p className="output-label">Output</p>
            <pre>{output || "(no output)"}</pre>
          </div>
        )}
      </div>
    </section>
  );
}
