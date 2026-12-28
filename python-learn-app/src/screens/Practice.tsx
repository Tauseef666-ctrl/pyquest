import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PRACTICE_CHALLENGES,
  PRACTICE_TOPICS,
  getPracticePool,
  makeSprintSet,
  pickAdaptiveItem,
  pickDailyChallenge,
  topicMatches,
} from "../data/practice";
import { PREDICT_ITEMS } from "../data/predictOutput";
import { FIX_BUG_ITEMS } from "../data/fixBug";
import type {
  FixBugItem,
  PracticeChallengeItem,
  PracticeItem,
  PredictItem,
} from "../data/types";
import { chapterTitleOf } from "../data/practice";
import { useAppStore } from "../store/appStore";
import { getDateKey } from "../utils/date";
import Icon, { type IconName } from "../components/Icon";
import { Button, EmptyState, Pill, ProgressBar } from "../components/ui";
import PythonRunner from "../components/Runner";
import { playErrorSound, playSuccessSound, vibrate } from "../utils/feedback";

type Mode =
  "adaptive" | "sprint" | "daily" | "fixbug" | "predict" | "topics" | "missed";

const MODES: { id: Mode; label: string; icon: IconName }[] = [
  { id: "adaptive", label: "Adaptive", icon: "brain" },
  { id: "sprint", label: "Timed sprint", icon: "timer" },
  { id: "daily", label: "Daily challenge", icon: "calendar" },
  { id: "fixbug", label: "Fix the bug", icon: "bug" },
  { id: "predict", label: "Predict output", icon: "eye" },
  { id: "topics", label: "Topics", icon: "grid" },
  { id: "missed", label: "Missed", icon: "repeat" },
];

/* ------------------------------------------------------------- Code challenge */

function CodePractice({
  item,
  solved = false,
  onDone,
  onSkip,
}: {
  item: PracticeChallengeItem;
  solved?: boolean;
  onDone: (ok: boolean) => void;
  onSkip?: () => void;
}) {
  const [code, setCode] = useState(item.starterCode);
  const [done, setDone] = useState(solved);
  const [showHints, setShowHints] = useState(false);
  const reported = useRef(false);

  useEffect(() => {
    setCode(item.starterCode);
    setDone(solved);
    reported.current = false;
    setShowHints(false);
  }, [item.id, item.starterCode, solved]);

  return (
    <article className="practice-card card">
      <header className="practice-head">
        <div className="practice-head-main">
          <div className="practice-badges">
            <Pill tone="accent" icon="target">
              {chapterTitleOf(item.chapterId)}
            </Pill>
            <Pill
              tone={
                item.difficulty === "easy"
                  ? "success"
                  : item.difficulty === "medium"
                    ? "yellow"
                    : "danger"
              }
            >
              {item.difficulty}
            </Pill>
          </div>
          <h3>{item.prompt}</h3>
        </div>
        {done && (
          <Pill tone="success" icon="check">
            Solved
          </Pill>
        )}
      </header>

      <PythonRunner
        key={item.id}
        code={code}
        onChange={setCode}
        expectedOutput={item.expectedOutput}
        showExpected={true}
        minHeight="200px"
        runLabel="Run & check"
        ariaLabel="Practice code editor"
        onResult={(_res, ok) => {
          if (ok && !reported.current) {
            reported.current = true;
            setDone(true);
            onDone(true);
          }
        }}
      />

      <div className="practice-card-foot">
        <div className="practice-foot-left">
          {item.hints.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              icon="bulb"
              onClick={() => setShowHints((v) => !v)}
              aria-expanded={showHints}
            >
              {showHints ? "Hide hint" : "Show hint"}
            </Button>
          )}
        </div>
        <div className="practice-foot-right">
          {!done && item.hints.length > 0 && onDone && (
            <Button
              variant="ghost"
              size="sm"
              icon="arrowRight"
              onClick={() => onDone(false)}
            >
              Skip
            </Button>
          )}
          {done && onSkip && (
            <Button size="sm" iconRight="arrowRight" onClick={onSkip}>
              Next question
            </Button>
          )}
        </div>
      </div>
      {showHints && (
        <div className="hint-box">
          {item.hints.map((h, i) => (
            <p key={i}>
              <strong>Hint {i + 1}:</strong> {h}
            </p>
          ))}
        </div>
      )}
    </article>
  );
}

/* -------------------------------------------------------------- Predict item */

function PredictPractice({
  item,
  onDone,
  onSkip,
}: {
  item: PredictItem;
  onDone: (ok: boolean) => void;
  onSkip?: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const checked = selected !== null;
  const correct = checked && selected === item.answer;

  useEffect(() => {
    setSelected(null);
  }, [item.id]);

  function pick(idx: number) {
    if (checked) return;
    setSelected(idx);
    const ok = idx === item.answer;
    if (ok) {
      playSuccessSound();
      void vibrate(8);
    } else {
      playErrorSound();
      void vibrate([15, 30, 15]);
    }
    onDone(ok);
  }

  return (
    <article className="practice-card card">
      <header className="practice-head">
        <div className="practice-head-main">
          <div className="practice-badges">
            <Pill tone="accent" icon="eye">
              {chapterTitleOf(item.chapterId)}
            </Pill>
            <Pill
              tone={
                item.difficulty === "easy"
                  ? "success"
                  : item.difficulty === "medium"
                    ? "yellow"
                    : "danger"
              }
            >
              {item.difficulty}
            </Pill>
          </div>
          <h3>What does this code print?</h3>
        </div>
      </header>

      <pre className="code-block">
        <code>{item.code}</code>
      </pre>

      <div className="quiz-options" role="group" aria-label="Output options">
        {item.options.map((opt, i) => {
          let cls = "";
          if (checked) {
            if (i === item.answer) cls = "option-correct";
            else if (i === selected) cls = "option-wrong";
          } else if (i === selected) cls = "option-selected";
          return (
            <button
              key={i}
              type="button"
              className={`quiz-option ${cls}`}
              onClick={() => pick(i)}
              disabled={checked}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="option-text">
                <code>{opt}</code>
              </span>
              {checked && i === item.answer && (
                <Icon name="check" size={17} className="option-mark" />
              )}
              {checked && i === selected && i !== item.answer && (
                <Icon name="x" size={17} className="option-mark" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {checked && (
          <motion.div
            className={`quiz-feedback ${correct ? "feedback-correct" : "feedback-wrong"}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="feedback-head">
              <span className="feedback-icon">
                <Icon name={correct ? "check" : "x"} size={16} />
              </span>
              <strong>{correct ? "Correct!" : "Not quite"}</strong>
            </div>
            <p>{item.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {checked && onSkip && (
        <div className="practice-card-foot">
          <span />
          <Button size="sm" iconRight="arrowRight" onClick={onSkip}>
            Next question
          </Button>
        </div>
      )}
    </article>
  );
}

/* ----------------------------------------------------------------- Fix bug */

function FixBugPractice({
  item,
  onDone,
  onSkip,
}: {
  item: FixBugItem;
  onDone: (ok: boolean) => void;
  onSkip?: () => void;
}) {
  const [code, setCode] = useState(item.buggyCode);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const reported = useRef(false);

  useEffect(() => {
    setCode(item.buggyCode);
    setSolved(false);
    setShowHint(false);
    reported.current = false;
  }, [item.id, item.buggyCode]);

  return (
    <article className="practice-card card">
      <header className="practice-head">
        <div className="practice-head-main">
          <div className="practice-badges">
            <Pill tone="accent" icon="bug">
              {chapterTitleOf(item.chapterId)}
            </Pill>
            <Pill
              tone={
                item.difficulty === "easy"
                  ? "success"
                  : item.difficulty === "medium"
                    ? "yellow"
                    : "danger"
              }
            >
              {item.difficulty}
            </Pill>
          </div>
          <h3>{item.title}</h3>
          <p className="challenge-prompt">{item.prompt}</p>
        </div>
        {solved && (
          <Pill tone="success" icon="check">
            Fixed
          </Pill>
        )}
      </header>

      <PythonRunner
        key={item.id}
        code={code}
        onChange={setCode}
        expectedOutput={item.expectedOutput}
        showExpected={true}
        minHeight="180px"
        runLabel="Run fix"
        ariaLabel="Bug fix editor"
        onResult={(_res, ok) => {
          if (ok && !reported.current) {
            reported.current = true;
            setSolved(true);
            onDone(true);
          }
        }}
      />

      {solved && (
        <div className="hint-box hint-success">
          <p>
            <strong>Why it works:</strong> {item.explanation}
          </p>
        </div>
      )}

      <div className="practice-card-foot">
        <div className="practice-foot-left">
          <Button
            variant="ghost"
            size="sm"
            icon="bulb"
            onClick={() => setShowHint((v) => !v)}
            aria-expanded={showHint}
          >
            {showHint ? "Hide hint" : "Show hint"}
          </Button>
        </div>
        {solved && onSkip && (
          <Button size="sm" iconRight="arrowRight" onClick={onSkip}>
            Next bug
          </Button>
        )}
      </div>
      {showHint && !solved && (
        <div className="hint-box">
          <p>
            <strong>Hint:</strong> {item.hint}
          </p>
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------- Adaptive mode */

function AdaptiveMode({ topic }: { topic: string }) {
  const progress = useAppStore((s) => s.progress);
  const recordPractice = useAppStore((s) => s.recordPractice);
  const pool = useMemo(() => getPracticePool(topic), [topic]);
  const [item, setItem] = useState<PracticeItem | null>(() =>
    pickAdaptiveItem(progress, pool),
  );
  const [answered, setAnswered] = useState(false);
  const [round, setRound] = useState(0);

  function next() {
    setItem(pickAdaptiveItem(useAppStore.getState().progress, pool));
    setAnswered(false);
    setRound((r) => r + 1);
  }

  const topicLabel =
    PRACTICE_TOPICS.find((t) => t.id === topic)?.label ?? "All topics";

  if (!item) {
    return (
      <EmptyState
        icon="target"
        title="No practice items for this topic"
        description="Pick another topic to keep practising."
      />
    );
  }

  return (
    <div className="practice-run">
      <div className="practice-run-head">
        <div>
          <span className="eyebrow">Adaptive practice · {topicLabel}</span>
          <p className="muted small">
            Questions adapt to the topics you miss most.
          </p>
        </div>
        <Pill tone="neutral" icon="shuffle">
          Round {round + 1}
        </Pill>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${item.id}-${round}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
          {item.kind === "code" && (
            <CodePractice
              item={item}
              onDone={(ok) => {
                if (!answered) {
                  setAnswered(true);
                  recordPractice(ok);
                }
              }}
              onSkip={answered ? next : undefined}
            />
          )}
          {item.kind === "predict" && (
            <PredictPractice
              item={item}
              onDone={(ok) => {
                setAnswered(true);
                recordPractice(ok);
              }}
              onSkip={next}
            />
          )}
          {item.kind === "fixbug" && (
            <FixBugPractice
              item={item}
              onDone={(ok) => {
                if (!answered) {
                  setAnswered(true);
                  recordPractice(ok);
                }
              }}
              onSkip={answered ? next : undefined}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="practice-run-actions">
        <Button variant="secondary" icon="shuffle" onClick={next}>
          New question
        </Button>
        {item.kind === "code" && answered && (
          <Button iconRight="arrowRight" onClick={next}>
            Next question
          </Button>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Sprint mode */

function SprintMode() {
  const recordSprint = useAppStore((s) => s.recordSprint);
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [items, setItems] = useState<PredictItem[]>([]);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [summary, setSummary] = useState<{
    improved: boolean;
    xp: number;
  } | null>(null);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(id);
          finish(correct, answered);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function start() {
    const pool = makeSprintSet(Date.now()).filter(
      (it): it is PredictItem => it.kind === "predict",
    );
    // Top up from the full predict pool so the sprint always has 8 items.
    if (pool.length < 8) {
      const have = new Set(pool.map((p) => p.id));
      for (const p of PREDICT_ITEMS) {
        if (pool.length >= 8) break;
        if (!have.has(p.id)) pool.push(p);
      }
    }
    setItems(pool);
    setIndex(0);
    setCorrect(0);
    setAnswered(0);
    setTimeLeft(120);
    setSummary(null);
    setPhase("playing");
  }

  function finish(finalCorrect: number, finalAnswered: number) {
    const result = recordSprint(finalCorrect, Math.max(finalAnswered, 0));
    setSummary(result);
    setPhase("done");
  }

  function answer(idx: number, item: PredictItem) {
    const ok = idx === item.answer;
    const nextCorrect = correct + (ok ? 1 : 0);
    const nextAnswered = answered + 1;
    if (ok) {
      playSuccessSound();
      void vibrate(8);
    } else {
      playErrorSound();
    }
    setCorrect(nextCorrect);
    setAnswered(nextAnswered);
    if (index + 1 >= items.length) {
      finish(nextCorrect, nextAnswered);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (phase === "idle") {
    return (
      <div className="sprint-intro card">
        <div className="sprint-icon">
          <Icon name="timer" size={28} />
        </div>
        <h2>2-minute Python sprint</h2>
        <p className="muted">
          Eight rapid “predict the output” questions. Beat your best score to
          earn XP — fast answers, no code execution needed.
        </p>
        <Button size="lg" icon="play" onClick={start}>
          Start sprint
        </Button>
      </div>
    );
  }

  if (phase === "done") {
    const total = items.length || 1;
    const pct = Math.round((correct / total) * 100);
    return (
      <motion.div
        className="sprint-summary card"
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Pill tone="yellow" icon="timer">
          Sprint complete
        </Pill>
        <div className="sprint-score">
          <strong>
            {correct}/{items.length}
          </strong>
          <span>{pct}% correct</span>
        </div>
        <ProgressBar
          value={correct}
          max={items.length}
          tone={pct >= 75 ? "success" : "yellow"}
        />
        {summary && (
          <p className="muted">
            {summary.xp > 0
              ? `+${summary.xp} XP earned${summary.improved ? " · new personal best!" : ""}`
              : summary.improved
                ? "New personal best!"
                : "No new XP this round — beat your best to earn more."}
          </p>
        )}
        <Button icon="repeat" onClick={start}>
          Sprint again
        </Button>
      </motion.div>
    );
  }

  const item = items[index];
  if (!item) return null;

  return (
    <div className="sprint-play">
      <div className="sprint-bar card">
        <span className="sprint-count">
          Question {index + 1} / {items.length} · {correct} correct
        </span>
        <span
          className={`sprint-timer ${timeLeft <= 20 ? "timer-low" : ""}`}
          aria-live="polite"
        >
          <Icon name="clock" size={15} /> {Math.floor(timeLeft / 60)}:
          {String(timeLeft % 60).padStart(2, "0")}
        </span>
        <ProgressBar value={timeLeft} max={120} height={5} tone="yellow" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.16 }}
        >
          <article className="practice-card card">
            <header className="practice-head">
              <div className="practice-head-main">
                <span className="eyebrow">
                  {chapterTitleOf(item.chapterId)} · {item.difficulty}
                </span>
                <h3>What does this code print?</h3>
              </div>
            </header>
            <pre className="code-block">
              <code>{item.code}</code>
            </pre>
            <div
              className="quiz-options"
              role="group"
              aria-label="Output options"
            >
              {item.options.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  className="quiz-option"
                  onClick={() => answer(i, item)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="option-text">
                    <code>{opt}</code>
                  </span>
                </button>
              ))}
            </div>
          </article>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------- Daily mode */

function DailyMode() {
  const progress = useAppStore((s) => s.progress);
  const completeDailyChallenge = useAppStore((s) => s.completeDailyChallenge);
  const today = getDateKey();
  const item = useMemo(() => {
    if (
      progress.dailyChallenge.date === today &&
      progress.dailyChallenge.itemId
    ) {
      return (
        PRACTICE_CHALLENGES.find(
          (p) => p.id === progress.dailyChallenge.itemId,
        ) ?? pickDailyChallenge(today)
      );
    }
    return pickDailyChallenge(today);
  }, [progress.dailyChallenge, today]);

  const done =
    progress.dailyChallenge.date === today && progress.dailyChallenge.done;

  if (!item) {
    return <EmptyState icon="calendar" title="No daily challenge available" />;
  }

  return (
    <div className="daily-practice">
      <div className="daily-banner card">
        <div className="daily-banner-icon">
          <Icon name="calendar" size={22} />
        </div>
        <div>
          <span className="eyebrow">{today}</span>
          <h2>
            {done ? "Today's challenge is solved!" : "Today's daily challenge"}
          </h2>
          <p className="muted">
            {done
              ? "Come back tomorrow for a fresh challenge. Keep that streak alive!"
              : "Solve it once today for +50 XP and a daily quest tick."}
          </p>
        </div>
        <Pill tone={done ? "success" : "yellow"} icon={done ? "check" : "zap"}>
          {done ? "Completed" : "+50 XP"}
        </Pill>
      </div>
      <CodePractice
        item={item}
        solved={done}
        onDone={(ok) => {
          completeDailyChallenge(ok);
        }}
      />
    </div>
  );
}

/* --------------------------------------------------------------- List modes */

function FixBugMode() {
  const recordPractice = useAppStore((s) => s.recordPractice);
  const [topic, setTopic] = useState("all");
  const items = useMemo(
    () => FIX_BUG_ITEMS.filter((i) => topicMatches(i.topic, topic)),
    [topic],
  );
  const [index, setIndex] = useState(0);
  const item = items[index % Math.max(1, items.length)];

  useEffect(() => setIndex(0), [topic]);

  return (
    <div className="practice-list-mode">
      <div className="chip-scroll" aria-label="Filter bugs by topic">
        <button
          type="button"
          className={`chip ${topic === "all" ? "chip-active" : ""}`}
          onClick={() => setTopic("all")}
        >
          All bugs ({FIX_BUG_ITEMS.length})
        </button>
        {Array.from(new Set(FIX_BUG_ITEMS.map((i) => i.topic))).map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${topic === t ? "chip-active" : ""}`}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {item ? (
        <FixBugPractice
          key={`${item.id}-${index}`}
          item={item}
          onDone={(ok) => {
            if (ok) recordPractice(true);
          }}
          onSkip={() => setIndex((i) => (i + 1) % items.length)}
        />
      ) : (
        <EmptyState icon="bug" title="No bugs in this topic" />
      )}
      <p className="muted small center">
        Bug {index + 1} of {items.length}
      </p>
    </div>
  );
}

function PredictMode() {
  const recordPractice = useAppStore((s) => s.recordPractice);
  const [topic, setTopic] = useState("all");
  const items = useMemo(
    () => PREDICT_ITEMS.filter((i) => topicMatches(i.topic, topic)),
    [topic],
  );
  const [index, setIndex] = useState(0);
  const item = items[index % Math.max(1, items.length)];

  useEffect(() => setIndex(0), [topic]);

  return (
    <div className="practice-list-mode">
      <div className="chip-scroll" aria-label="Filter predictions by topic">
        <button
          type="button"
          className={`chip ${topic === "all" ? "chip-active" : ""}`}
          onClick={() => setTopic("all")}
        >
          All ({PREDICT_ITEMS.length})
        </button>
        {Array.from(new Set(PREDICT_ITEMS.map((i) => i.topic))).map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${topic === t ? "chip-active" : ""}`}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {item ? (
        <PredictPractice
          key={`${item.id}-${index}`}
          item={item}
          onDone={(ok) => recordPractice(ok)}
          onSkip={() => setIndex((i) => (i + 1) % items.length)}
        />
      ) : (
        <EmptyState icon="eye" title="No output puzzles in this topic" />
      )}
      <p className="muted small center">
        Puzzle {index + 1} of {items.length}
      </p>
    </div>
  );
}

function TopicsMode({ onPick }: { onPick: (topic: string) => void }) {
  const pool = getPracticePool("all");
  return (
    <div className="topics-mode">
      <p className="muted">
        Choose a topic to focus adaptive practice, or jump into chapter
        material.
      </p>
      <div className="topic-grid">
        {PRACTICE_TOPICS.filter((t) => t.id !== "all").map((t) => {
          const count = pool.filter((p) => topicMatches(p.topic, t.id)).length;
          const topicChapters = PRACTICE_CHALLENGES.filter((c) =>
            topicMatches(c.topic, t.id),
          );
          return (
            <button
              key={t.id}
              type="button"
              className="topic-card card"
              onClick={() => onPick(t.id)}
              disabled={count === 0}
            >
              <span className="topic-card-top">
                <strong>{t.label}</strong>
                <Pill tone={count > 0 ? "accent" : "neutral"}>
                  {count} item{count === 1 ? "" : "s"}
                </Pill>
              </span>
              <span className="muted small">
                {topicChapters.length} chapter challenge
                {topicChapters.length === 1 ? "" : "s"}
              </span>
              <span className="topic-card-foot">
                Practice this topic <Icon name="arrowRight" size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MissedMode() {
  const missed = useAppStore((s) => s.progress.quizMissed);
  const removeMissedQuestion = useAppStore((s) => s.removeMissedQuestion);
  const clearMissedQuestions = useAppStore((s) => s.clearMissedQuestions);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  if (missed.length === 0) {
    return (
      <EmptyState
        icon="check"
        title="No missed questions"
        description="Questions you answer incorrectly in chapter quizzes land here for review."
        action={
          <Link to="/chapters">
            <Button icon="book">Browse chapters</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="missed-mode">
      <div className="missed-head">
        <p className="muted">
          {missed.length} question{missed.length === 1 ? "" : "s"} to review
        </p>
        <Button
          size="sm"
          variant="ghost"
          icon="trash"
          onClick={clearMissedQuestions}
        >
          Clear all
        </Button>
      </div>
      <div className="missed-list">
        {missed.map((m) => {
          const show = revealed[m.id];
          return (
            <article key={m.id} className="missed-card card">
              <div className="missed-card-head">
                <Pill tone="accent" icon="book">
                  {chapterTitleOf(m.chapterId)}
                </Pill>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => removeMissedQuestion(m.id)}
                  aria-label="Remove from missed questions"
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
              <h3>{m.question}</h3>
              {m.code && (
                <pre className="code-block">
                  <code>{m.code}</code>
                </pre>
              )}
              {m.chosen && (
                <p className="missed-your-answer">
                  Your answer: <code>{m.chosen}</code>
                </p>
              )}
              {show ? (
                <div className="missed-answer">
                  <p>
                    Correct answer: <strong>{m.answer}</strong>
                  </p>
                  <p className="muted">{m.explanation}</p>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  icon="eye"
                  onClick={() => setRevealed((r) => ({ ...r, [m.id]: true }))}
                >
                  Reveal answer
                </Button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- Screen */

export default function Practice() {
  const [params, setParams] = useSearchParams();
  const progress = useAppStore((s) => s.progress);
  const modeParam = params.get("mode") as Mode | null;
  const mode: Mode =
    modeParam && MODES.some((m) => m.id === modeParam) ? modeParam : "adaptive";
  const topicParam = params.get("topic") ?? "all";
  const topic = PRACTICE_TOPICS.some((t) => t.id === topicParam)
    ? topicParam
    : "all";

  function setMode(next: Mode, nextTopic?: string) {
    const p = new URLSearchParams();
    if (next !== "adaptive") p.set("mode", next);
    if (nextTopic && nextTopic !== "all") p.set("topic", nextTopic);
    setParams(p, { replace: true });
  }

  const accuracy =
    progress.practiceStats.answered > 0
      ? Math.round(
          (progress.practiceStats.correct / progress.practiceStats.answered) *
            100,
        )
      : 0;

  return (
    <div className="practice-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Training grounds</span>
          <h1>Practice</h1>
          <p className="muted">
            Sharpen your Python instincts with adaptive drills, sprints and
            review.
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone="accent" icon="target">
            {progress.practiceStats.answered} answered
          </Pill>
          <Pill tone={accuracy >= 70 ? "success" : "yellow"} icon="trending">
            {accuracy}% accuracy
          </Pill>
        </div>
      </header>

      <div
        className="chip-scroll practice-mode-bar"
        role="tablist"
        aria-label="Practice modes"
      >
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`chip ${mode === m.id ? "chip-active" : ""}`}
            onClick={() => setMode(m.id)}
          >
            <Icon name={m.icon} size={14} /> {m.label}
            {m.id === "missed" && progress.quizMissed.length > 0 && (
              <span className="chip-count">{progress.quizMissed.length}</span>
            )}
          </button>
        ))}
      </div>

      {mode === "adaptive" && (
        <>
          <div className="chip-scroll" aria-label="Practice topic">
            {PRACTICE_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`chip chip-sub ${topic === t.id ? "chip-active" : ""}`}
                onClick={() => setMode("adaptive", t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <AdaptiveMode key={topic} topic={topic} />
        </>
      )}
      {mode === "sprint" && <SprintMode />}
      {mode === "daily" && <DailyMode />}
      {mode === "fixbug" && <FixBugMode />}
      {mode === "predict" && <PredictMode />}
      {mode === "topics" && (
        <TopicsMode onPick={(t) => setMode("adaptive", t)} />
      )}
      {mode === "missed" && <MissedMode />}
    </div>
  );
}
