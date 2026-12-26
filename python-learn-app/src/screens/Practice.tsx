import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppStore } from "../store/appStore";
import { CHAPTERS } from "../data/chapters";
import { whitehatChallenges } from "../data/whitehatChallenges";
import { getDateKey } from "../utils/date";
import PageHeader from "../components/PageHeader";
import ChallengeCard from "../components/ChallengeCard";
import Icon from "../components/Icon";
import { runPythonCode } from "../utils/pyodide";

type PracticeTab = "random" | "timed" | "daily" | "whitehat";

function seededRandom(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return (Math.abs(h) % 1000) / 1000;
}

const TIMED_SECONDS = 300;

export function Practice() {
  const { progress, recordChallengeResult } = useAppStore();
  const [tab, setTab] = useState<PracticeTab>("random");
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMED_SECONDS);
  const [timedActive, setTimedActive] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [challengeKey, setChallengeKey] = useState(0);

  const allChallenges = useMemo(
    () =>
      CHAPTERS.flatMap((ch) =>
        ch.challenges.map((c) => ({ ...c, chapterId: ch.id })),
      ),
    [],
  );

  const getAdaptiveDifficulty = useCallback((): "easy" | "medium" | "hard" => {
    const last = progress.lastResults || [];
    if (last.length < 3) return "easy";
    const avg = last.slice(-3).reduce((a, b) => a + b, 0) / 3;
    return avg >= 0.66 ? "hard" : avg >= 0.33 ? "medium" : "easy";
  }, [progress.lastResults]);

  const pickChallenge = useCallback(
    (t: PracticeTab) => {
      if (t === "whitehat") {
        const wh = whitehatChallenges.map((w) => ({
          prompt: `${w.title} — ${w.description}`,
          starterCode: w.initialCode,
          expectedOutput: "",
          hints: [w.hint],
          difficulty: w.difficulty as "easy" | "medium" | "hard",
        }));
        const idx = Math.floor(Math.random() * wh.length);
        setCurrentChallenge(wh[idx]);
        setChallengeIndex(idx);
        setChallengeKey((k) => k + 1);
        return;
      }

      let pool = allChallenges;

      if (t === "daily") {
        const seed = seededRandom(getDateKey());
        const idx = Math.floor(seed * allChallenges.length);
        setCurrentChallenge(allChallenges[idx]);
        setChallengeIndex(idx);
        setChallengeKey((k) => k + 1);
        return;
      }

      const diff = getAdaptiveDifficulty();
      if (t === "random" || t === "timed") {
        const filtered = pool.filter((c) => c.difficulty === diff);
        pool = filtered.length > 0 ? filtered : allChallenges;
      }

      const idx = Math.floor(Math.random() * pool.length);
      setCurrentChallenge(pool[idx]);
      setChallengeIndex(idx);
      setChallengeKey((k) => k + 1);
    },
    [allChallenges, getAdaptiveDifficulty],
  );

  useEffect(() => {
    pickChallenge(tab);
  }, [tab, pickChallenge]);

  useEffect(() => {
    if (!timedActive || tab !== "timed") return;
    if (timeLeft <= 0) {
      setTimedActive(false);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timedActive, timeLeft, tab]);

  const handleRun = async (code: string) => runPythonCode(code);

  const handleComplete = () => {
    setCorrect((c) => c + 1);
    setTotal((t) => t + 1);
    setXpEarned((x) => x + 50);
    recordChallengeResult(1);
    pickChallenge(tab);
  };

  const handleNext = () => {
    setTotal((t) => t + 1);
    recordChallengeResult(0);
    pickChallenge(tab);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const tabs: { key: PracticeTab; label: string }[] = [
    { key: "random", label: "Random" },
    { key: "timed", label: "Timed" },
    { key: "daily", label: "Daily" },
    { key: "whitehat", label: "White-hat" },
  ];

  const startTimed = () => {
    setTimeLeft(TIMED_SECONDS);
    setTimedActive(true);
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Drills"
        title="Practice Arena"
        subtitle="Adaptive challenges that match your recent results. Pick a mode, run your code, and earn XP."
      />

      <div className="practice-stats">
        <div className="card stat-card practice-stat">
          <p className="stat-label">
            <Icon name="check" size={13} />
            Correct
          </p>
          <p className="stat-value tone-accent">{correct}</p>
        </div>
        <div className="card stat-card practice-stat">
          <p className="stat-label">
            <Icon name="target" size={13} />
            Total
          </p>
          <p className="stat-value">{total}</p>
        </div>
        <div className="card stat-card practice-stat">
          <p className="stat-label">
            <Icon name="star" size={13} />
            XP earned
          </p>
          <p className="stat-value tone-gold">{xpEarned}</p>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label="Practice modes">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className="tab"
            onClick={() => {
              setTab(t.key);
              if (t.key === "timed") startTimed();
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "timed" && (
        <div className={`card timer-card${timeLeft < 60 ? " is-low" : ""}`}>
          <div>
            <p className="timer-label">Time left</p>
            <p className="timer-value">{formatTime(timeLeft)}</p>
          </div>
          <p className="timer-note">
            {timeLeft <= 0
              ? "Time's up — restart to keep drilling."
              : "Solve as many challenges as you can."}
          </p>
          {timeLeft <= 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={startTimed}
            >
              <Icon name="refresh" size={15} />
              Restart timer
            </button>
          )}
        </div>
      )}

      {currentChallenge && (
        <div className="tab-panel">
          <ChallengeCard
            key={challengeKey}
            challenge={currentChallenge}
            index={challengeIndex}
            onRun={handleRun}
            onComplete={handleComplete}
          />
          <div className="challenge-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleNext}
            >
              <Icon name="shuffle" size={15} />
              Skip challenge
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
