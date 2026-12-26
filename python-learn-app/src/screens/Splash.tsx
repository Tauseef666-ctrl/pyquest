import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CHAPTERS } from "../data/chapters";
import Icon from "../components/Icon";
import TerminalText from "../components/TerminalText";

const bootLines = [
  "Loading Python kernel…",
  "Initializing My Python workspace…",
  "Setting up quest chapters…",
  "Ready.",
];

const totalLessons = CHAPTERS.reduce((sum, ch) => sum + ch.theory.length, 0);
const totalChallenges = CHAPTERS.reduce(
  (sum, ch) => sum + ch.challenges.length,
  0,
);

export function Splash() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (step < bootLines.length - 1) {
      const t = setTimeout(() => setStep((s) => s + 1), 650);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone(true), 500);
    return () => clearTimeout(t);
  }, [step]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => navigate("/home", { replace: true }), 900);
    return () => clearTimeout(t);
  }, [done, navigate]);

  return (
    <div className="splash">
      <div className="splash-inner">
        <div className="splash-brand">
          <span className="splash-mark">
            <Icon name="code" size={28} strokeWidth={2.2} />
          </span>
          <div>
            <p className="splash-eyebrow">Learn + code on Android</p>
            <h1 className="splash-title">
              Py<span>Quest</span>
            </h1>
          </div>
        </div>

        <p className="splash-tagline">
          A guided Python course and your own <strong>My Python</strong> coding
          workspace — run real Python right in the browser, keep your snippets
          on the device, and level up one chapter at a time.
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="terminal-title">pyquest — boot</span>
          </div>
          <div className="terminal-body">
            {bootLines.slice(0, step + 1).map((line, i) => (
              <div
                key={line}
                className={`terminal-line${i === step && !done ? " is-current" : ""}`}
              >
                <span className="terminal-prompt">$</span>
                {i < step || done ? (
                  <span>{line}</span>
                ) : (
                  <TerminalText text={line} speed={22} />
                )}
              </div>
            ))}
            {done && (
              <div className="terminal-ready">
                <Icon name="check" size={15} />
                Ready — launching…
              </div>
            )}
          </div>
        </div>

        <div className="splash-foot">
          <p className="splash-hint">
            {CHAPTERS.length} chapters · {totalLessons} lessons ·{" "}
            {totalChallenges} challenges · My Python playground
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate("/home", { replace: true })}
          >
            Skip intro
            <Icon name="arrowRight" size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
