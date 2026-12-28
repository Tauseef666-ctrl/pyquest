import { useEffect, useMemo, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CHAPTERS,
  chapterChecklist,
  chapterMeta,
  getChapterById,
  isChapterUnlocked,
  normalizeChapterProgress,
  quizPassScore,
} from "../data/chapters";
import type { BookmarkSection, Chapter } from "../data/types";
import { useAppStore } from "../store/appStore";
import Icon, { type IconName } from "../components/Icon";
import { Button, Pill, ProgressBar } from "../components/ui";
import PythonRunner from "../components/Runner";
import QuizCard from "../components/QuizCard";
import { playSuccessSound, vibrate } from "../utils/feedback";
import { normalizeOutput } from "../utils/pyodide";

type TabId = "learn" | "examples" | "code" | "quiz" | "fun" | "recap";

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: "learn", label: "Learn", icon: "book" },
  { id: "examples", label: "Examples", icon: "code" },
  { id: "code", label: "Challenges", icon: "terminal" },
  { id: "quiz", label: "Quiz", icon: "target" },
  { id: "fun", label: "Fun Task", icon: "wand" },
  { id: "recap", label: "Recap", icon: "listChecks" },
];

function RichText({ text }: { text: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l));
        if (isList) {
          return (
            <ul className="rich-list" key={bi}>
              {lines.map((line, li) => (
                <li key={li}>
                  {renderInline(line.replace(/^\s*([-*•]|\d+\.)\s+/, ""))}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi}>
            {lines.map((line, li) => (
              <span key={li}>
                {renderInline(line)}
                {li < lines.length - 1 && <br />}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}

function renderInline(text: string) {
  const parts = text.split(/(`[^`]+`)/g).filter((p) => p !== "");
  return parts.map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function BookmarkButton({
  chapterId,
  section,
  index,
  title,
}: {
  chapterId: string;
  section: BookmarkSection;
  index: number;
  title: string;
}) {
  const bookmarks = useAppStore((s) => s.progress.bookmarks);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);
  const id = `${chapterId}:${section}:${index}`;
  const active = bookmarks.some((b) => b.id === id);
  return (
    <button
      type="button"
      className={`bookmark-btn ${active ? "bookmark-active" : ""}`}
      onClick={() => toggleBookmark(chapterId, section, index, title)}
      aria-pressed={active}
      title={active ? "Remove bookmark" : "Bookmark this section"}
    >
      <Icon name="bookmark" size={15} />
      <span>{active ? "Bookmarked" : "Bookmark"}</span>
    </button>
  );
}

function TheoryTab({ chapter }: { chapter: Chapter }) {
  const cp = normalizeChapterProgress(
    useAppStore((s) => s.progress.chapters[chapter.id]),
  );
  const markTheoryRead = useAppStore((s) => s.markTheoryRead);
  const reduce = useReducedMotion();
  const [page, setPage] = useState(() => {
    const nextUnread = chapter.theory.findIndex(
      (_, i) => !cp.theoryRead.includes(i),
    );
    return nextUnread === -1 ? 0 : nextUnread;
  });
  const total = chapter.theory.length;
  const current = chapter.theory[Math.min(page, total - 1)];

  useEffect(() => {
    markTheoryRead(chapter.id, page);
  }, [chapter.id, page, markTheoryRead]);

  return (
    <div className="theory-tab">
      <div className="theory-dots" role="tablist" aria-label="Theory pages">
        {chapter.theory.map((t, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === page}
            className={`theory-dot ${i === page ? "active" : ""} ${
              cp.theoryRead.includes(i) ? "read" : ""
            }`}
            onClick={() => setPage(i)}
            title={t.title}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={page}
          className="theory-card card"
          initial={reduce ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
          transition={{ duration: 0.22 }}
        >
          <header className="theory-head">
            <div>
              <span className="eyebrow">
                Page {page + 1} of {total}
              </span>
              <h2>{current.title}</h2>
            </div>
            <BookmarkButton
              chapterId={chapter.id}
              section="theory"
              index={page}
              title={current.title}
            />
          </header>
          <div className="rich-text">
            <RichText text={current.content} />
          </div>
          {current.codeExample && (
            <div className="theory-code">
              <div className="code-block-head">
                <span>
                  <Icon name="code" size={14} /> Example
                </span>
              </div>
              <pre className="code-block">
                <code>{current.codeExample}</code>
              </pre>
            </div>
          )}
          <footer className="theory-nav">
            <Button
              variant="secondary"
              icon="chevronLeft"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              Previous
            </Button>
            <span className="theory-nav-meta">
              {cp.theoryRead.length}/{total} read
            </span>
            <Button
              variant="primary"
              iconRight="chevronRight"
              disabled={page >= total - 1}
              onClick={() => setPage((p) => Math.min(total - 1, p + 1))}
            >
              Next page
            </Button>
          </footer>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

function ExampleCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const example = chapter.examples[index];
  const viewed = useAppStore((s) =>
    normalizeChapterProgress(
      s.progress.chapters[chapter.id],
    ).examplesViewed.includes(index),
  );
  const markExampleViewed = useAppStore((s) => s.markExampleViewed);
  const [code, setCode] = useState(example.code);

  useEffect(() => {
    setCode(example.code);
  }, [example.code]);

  return (
    <article className="example-card card">
      <header className="example-head">
        <div>
          <span className="eyebrow">Example {index + 1}</span>
          <h3>{example.title}</h3>
          <p className="muted">{example.description}</p>
        </div>
        <div className="example-head-actions">
          {viewed && (
            <Pill tone="success" icon="check">
              Viewed
            </Pill>
          )}
          <BookmarkButton
            chapterId={chapter.id}
            section="example"
            index={index}
            title={example.title}
          />
        </div>
      </header>
      <PythonRunner
        code={code}
        onChange={setCode}
        expectedOutput={example.output}
        showExpected={false}
        minHeight="160px"
        runLabel="Run example"
        ariaLabel={`Example: ${example.title}`}
        onResult={(_res, ok) => {
          if (ok) markExampleViewed(chapter.id, index);
        }}
      />
      <details className="expected-details">
        <summary>
          <Icon name="eye" size={14} /> Show expected output
        </summary>
        <pre className="code-block">
          <code>{example.output}</code>
        </pre>
      </details>
    </article>
  );
}

function ChallengeItem({
  chapter,
  index,
}: {
  chapter: Chapter;
  index: number;
}) {
  const challenge = chapter.challenges[index];
  const solved = useAppStore((s) =>
    normalizeChapterProgress(
      s.progress.chapters[chapter.id],
    ).challengesDone.includes(String(index)),
  );
  const completeChallenge = useAppStore((s) => s.completeChallenge);
  const [code, setCode] = useState(challenge.starterCode);
  const [hintCount, setHintCount] = useState(0);
  const [showHints, setShowHints] = useState(false);

  useEffect(() => {
    setCode(challenge.starterCode);
  }, [challenge.starterCode]);

  const difficultyTone =
    challenge.difficulty === "easy"
      ? "success"
      : challenge.difficulty === "medium"
        ? "yellow"
        : "danger";

  return (
    <article
      className={`challenge-item card ${solved ? "challenge-solved" : ""}`}
    >
      <header className="challenge-head">
        <div className="challenge-title-row">
          <span className="challenge-index">{index + 1}</span>
          <div>
            <h3>Challenge {index + 1}</h3>
            <p className="challenge-prompt">{challenge.prompt}</p>
          </div>
        </div>
        <div className="challenge-badges">
          <Pill tone={difficultyTone as "success" | "yellow" | "danger"}>
            {challenge.difficulty}
          </Pill>
          {solved ? (
            <Pill tone="success" icon="check">
              Solved
            </Pill>
          ) : (
            <BookmarkButton
              chapterId={chapter.id}
              section="challenge"
              index={index}
              title={`Challenge ${index + 1}`}
            />
          )}
        </div>
      </header>

      <PythonRunner
        key={chapter.id + index}
        code={code}
        onChange={setCode}
        expectedOutput={challenge.expectedOutput}
        showExpected={true}
        minHeight="200px"
        runLabel="Run & check"
        ariaLabel={`Challenge ${index + 1} code editor`}
        onResult={(_res, ok) => {
          if (ok && !solved) completeChallenge(chapter.id, index);
        }}
      />

      <div className="challenge-tools">
        {challenge.hints.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            icon="bulb"
            onClick={() => {
              setShowHints((v) => !v);
              if (!showHints && hintCount === 0) setHintCount(1);
            }}
            aria-expanded={showHints}
          >
            {showHints ? "Hide hints" : `Hints (${challenge.hints.length})`}
          </Button>
        )}
        {solved && (
          <Button
            variant="ghost"
            size="sm"
            icon="repeat"
            onClick={() => {
              setCode(challenge.starterCode);
              setShowHints(false);
              setHintCount(0);
            }}
          >
            Reset starter code
          </Button>
        )}
      </div>

      {showHints && (
        <div className="hint-box">
          {challenge.hints.slice(0, hintCount).map((hint, i) => (
            <p key={i}>
              <strong>Hint {i + 1}:</strong> {hint}
            </p>
          ))}
          {hintCount < challenge.hints.length && (
            <Button
              variant="secondary"
              size="sm"
              icon="plus"
              onClick={() => setHintCount((c) => c + 1)}
            >
              Reveal another hint
            </Button>
          )}
        </div>
      )}
    </article>
  );
}

function FunTaskTab({ chapter }: { chapter: Chapter }) {
  const done = useAppStore(
    (s) =>
      normalizeChapterProgress(s.progress.chapters[chapter.id]).funTaskDone,
  );
  const completeFunTask = useAppStore((s) => s.completeFunTask);
  const [code, setCode] = useState(chapter.funTask.starterCode);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setCode(chapter.funTask.starterCode);
  }, [chapter.funTask.starterCode]);

  return (
    <article className="fun-card card">
      <header className="challenge-head">
        <div className="challenge-title-row">
          <span className="challenge-index">
            <Icon name="wand" size={16} />
          </span>
          <div>
            <span className="eyebrow">Fun task · +25 XP</span>
            <h2>{chapter.funTask.title}</h2>
            <p className="challenge-prompt">{chapter.funTask.description}</p>
          </div>
        </div>
        <div className="challenge-badges">
          {done ? (
            <Pill tone="success" icon="check">
              Completed
            </Pill>
          ) : (
            <BookmarkButton
              chapterId={chapter.id}
              section="funTask"
              index={0}
              title={chapter.funTask.title}
            />
          )}
        </div>
      </header>

      <ol className="fun-steps">
        {chapter.funTask.instructions.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      <div className="fun-expect">
        <Icon name="info" size={15} />
        <div>
          <strong>Expected behaviour</strong>
          <p>{chapter.funTask.expectedBehavior}</p>
        </div>
      </div>

      <PythonRunner
        key={chapter.id}
        code={code}
        onChange={setCode}
        minHeight="220px"
        runLabel="Run your project"
        ariaLabel={`Fun task: ${chapter.funTask.title}`}
      />

      <div className="fun-actions">
        <Button
          variant="ghost"
          size="sm"
          icon="bulb"
          onClick={() => setShowHint((v) => !v)}
          aria-expanded={showHint}
        >
          {showHint ? "Hide hint" : "Show hint"}
        </Button>
        {!done ? (
          <Button
            variant="yellow"
            icon="check"
            onClick={() => {
              completeFunTask(chapter.id);
              playSuccessSound();
              void vibrate(12);
            }}
          >
            Mark task complete · +25 XP
          </Button>
        ) : (
          <Pill tone="success" icon="check">
            Nice work — this task is done
          </Pill>
        )}
      </div>
      {showHint && (
        <div className="hint-box">
          <p>
            <strong>Hint:</strong> {chapter.funTask.hint}
          </p>
        </div>
      )}
    </article>
  );
}

function RecapNotes({ chapter }: { chapter: Chapter }) {
  const notes = useAppStore((s) => s.progress.notes);
  const addNote = useAppStore((s) => s.addNote);
  const deleteNote = useAppStore((s) => s.deleteNote);
  const [text, setText] = useState("");
  const chapterNotes = notes.filter((n) => n.chapterId === chapter.id);

  return (
    <section className="recap-notes card">
      <h3>
        <Icon name="note" size={17} /> Your notes for this chapter
      </h3>
      <textarea
        className="text-area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a takeaway, a gotcha, or a snippet you want to remember…"
        rows={3}
        aria-label="New note"
      />
      <div className="recap-note-actions">
        <Button
          size="sm"
          icon="plus"
          disabled={!text.trim()}
          onClick={() => {
            addNote(chapter.id, text);
            setText("");
          }}
        >
          Add note
        </Button>
      </div>
      {chapterNotes.length > 0 && (
        <ul className="note-list">
          {chapterNotes.map((n) => (
            <li key={n.id} className="note-item">
              <p>{n.text}</p>
              <button
                type="button"
                className="icon-btn"
                onClick={() => deleteNote(n.id)}
                aria-label="Delete note"
              >
                <Icon name="trash" size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function QuizTab({ chapter }: { chapter: Chapter }) {
  const cp = normalizeChapterProgress(
    useAppStore((s) => s.progress.chapters[chapter.id]),
  );
  const submitQuiz = useAppStore((s) => s.submitQuiz);
  const passMark = quizPassScore(chapter.quiz.length);

  return (
    <div className="quiz-tab">
      <div className="quiz-tab-head">
        <div>
          <h2>Chapter quiz</h2>
          <p className="muted">
            {chapter.quiz.length} questions · pass mark {passMark} correct
            {cp.quizBest > 0
              ? ` · best ${cp.quizBest}/${chapter.quiz.length}`
              : ""}
          </p>
        </div>
        <div className="quiz-tab-badges">
          {cp.quizPassed ? (
            <Pill tone="success" icon="check">
              Passed
            </Pill>
          ) : (
            <Pill tone="neutral" icon="target">
              Not passed yet
            </Pill>
          )}
          <BookmarkButton
            chapterId={chapter.id}
            section="quiz"
            index={0}
            title="Chapter quiz"
          />
        </div>
      </div>
      <QuizCard
        key={chapter.id}
        questions={chapter.quiz}
        chapterId={chapter.id}
        idPrefix={`quiz-${chapter.id}`}
        passMark={passMark}
        onFinish={({ score, total, missed, results }) => {
          submitQuiz(chapter.id, score, total, missed, results);
        }}
      />
    </div>
  );
}

function RecapTab({ chapter }: { chapter: Chapter }) {
  const progress = useAppStore((s) => s.progress);
  const markRecapRead = useAppStore((s) => s.markRecapRead);
  const cp = normalizeChapterProgress(progress.chapters[chapter.id]);
  const checklist = chapterChecklist(chapter, cp);
  const meta = chapterMeta(chapter.id);
  const next = CHAPTERS[chapter.index + 1];

  useEffect(() => {
    markRecapRead(chapter.id);
  }, [chapter.id, markRecapRead]);

  const items: { label: string; done: boolean; hint: string }[] = [
    {
      label: "Read the theory",
      done: checklist.theory,
      hint: `${cp.theoryRead.length}/${chapter.theory.length} pages`,
    },
    {
      label: "Run the examples",
      done: checklist.examples,
      hint: `${cp.examplesViewed.length}/${chapter.examples.length} viewed`,
    },
    {
      label: "Solve a coding challenge",
      done: checklist.challenges,
      hint: `${cp.challengesDone.length}/${chapter.challenges.length} solved`,
    },
    {
      label: "Pass the quiz",
      done: checklist.quiz,
      hint: cp.quizPassed
        ? "Passed"
        : `Best ${cp.quizBest}/${chapter.quiz.length}`,
    },
    {
      label: "Finish the fun task",
      done: checklist.funTask,
      hint: cp.funTaskDone ? "Completed" : "Not yet",
    },
  ];

  return (
    <div className="recap-tab">
      <div className="recap-grid">
        <article className="recap-card card">
          <h2>Recap</h2>
          <p className="muted">{meta.summary}</p>
          <ul className="recap-keypoints">
            {chapter.theory.map((t, i) => (
              <li key={i}>
                <Icon name="check" size={15} />
                <span>{t.title}</span>
              </li>
            ))}
          </ul>
          <div className="chapter-tags">
            {meta.topics.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </article>

        <article className="recap-card card">
          <h2>Chapter checklist</h2>
          <ProgressBar value={checklist.percent} max={100} label="Completion" />
          <ul className="checklist">
            {items.map((item) => (
              <li
                key={item.label}
                className={item.done ? "check-done" : "check-todo"}
              >
                <span className="check-icon">
                  <Icon name={item.done ? "check" : "x"} size={13} />
                </span>
                <span className="check-label">{item.label}</span>
                <span className="check-hint">{item.hint}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <RecapNotes chapter={chapter} />

      <div className="recap-next card">
        {next ? (
          <>
            <div>
              <span className="eyebrow">Up next</span>
              <h3>
                Chapter {next.index + 1} · {next.title}
              </h3>
              <p className="muted">{chapterMeta(next.id).summary}</p>
            </div>
            <Link to={`/chapter/${next.id}?tab=learn`}>
              <Button iconRight="arrowRight">Continue</Button>
            </Link>
          </>
        ) : (
          <>
            <div>
              <span className="eyebrow">Final chapter</span>
              <h3>You reached the end of the course!</h3>
              <p className="muted">
                Head to your profile to claim your certificates.
              </p>
            </div>
            <Link to="/profile">
              <Button iconRight="award" variant="yellow">
                View certificates
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function ChapterDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const chapter = getChapterById(id);
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const setCurrentChapter = useAppStore((s) => s.setCurrentChapter);
  const reduce = useReducedMotion();

  const tab = (params.get("tab") as TabId | null) ?? "learn";
  const activeTab: TabId = TABS.some((t) => t.id === tab) ? tab : "learn";

  useEffect(() => {
    if (chapter) setCurrentChapter(chapter.id);
  }, [chapter, setCurrentChapter]);

  if (!chapter) {
    return (
      <div className="chapter-missing">
        <div className="empty-state">
          <div className="empty-icon">
            <Icon name="book" size={26} />
          </div>
          <h3>Chapter not found</h3>
          <p>That chapter doesn’t exist in the curriculum.</p>
          <Button icon="arrowLeft" onClick={() => navigate("/chapters")}>
            Back to chapters
          </Button>
        </div>
      </div>
    );
  }

  const meta = chapterMeta(chapter.id);
  const cp = normalizeChapterProgress(progress.chapters[chapter.id]);
  const checklist = chapterChecklist(chapter, cp);
  const unlocked =
    settings.freeRoam || isChapterUnlocked(chapter.index, progress);
  const prevChapter = CHAPTERS[chapter.index - 1];
  const nextChapter = CHAPTERS[chapter.index + 1];

  function setTab(nextTab: TabId) {
    const next = new URLSearchParams(params);
    if (nextTab === "learn") next.delete("tab");
    else next.set("tab", nextTab);
    setParams(next, { replace: true });
  }

  if (!unlocked) {
    return (
      <div className="chapter-locked-screen">
        <div className="locked-card card">
          <div className="locked-icon">
            <Icon name="lock" size={32} />
          </div>
          <span className="eyebrow">Mastery track</span>
          <h1>{chapter.title} is locked</h1>
          <p className="muted">
            Complete every earlier chapter to unlock this mastery chapter. You
            can also turn on Free roam in Settings.
          </p>
          <div className="locked-actions">
            <Button icon="arrowLeft" onClick={() => navigate("/chapters")}>
              Back to chapters
            </Button>
            <Link to="/settings">
              <Button variant="secondary" icon="settings">
                Open settings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-detail">
      <header className="chapter-hero card">
        <div className="chapter-hero-top">
          <Link to="/chapters" className="back-link">
            <Icon name="arrowLeft" size={15} /> Chapters
          </Link>
          <div className="chapter-hero-nav">
            {prevChapter && (
              <Link
                to={`/chapter/${prevChapter.id}`}
                className="icon-btn"
                aria-label={`Previous chapter: ${prevChapter.title}`}
                title={prevChapter.title}
              >
                <Icon name="chevronLeft" size={18} />
              </Link>
            )}
            {nextChapter && (
              <Link
                to={`/chapter/${nextChapter.id}`}
                className="icon-btn"
                aria-label={`Next chapter: ${nextChapter.title}`}
                title={nextChapter.title}
              >
                <Icon name="chevronRight" size={18} />
              </Link>
            )}
          </div>
        </div>

        <div className="chapter-hero-main">
          <div className="chapter-hero-title">
            <div className="chapter-hero-badges">
              <Pill tone="accent">Chapter {chapter.index + 1}</Pill>
              <Pill tone="neutral" icon="layers">
                {meta.module.replace("-", " ")}
              </Pill>
              {checklist.complete && (
                <Pill tone="success" icon="check">
                  Complete
                </Pill>
              )}
            </div>
            <h1>{chapter.title}</h1>
            <p>{meta.summary}</p>
            <div className="chapter-tags">
              {meta.topics.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="chapter-hero-side">
            <div className="chapter-hero-pct">
              <strong>{checklist.percent}%</strong>
              <span>completed</span>
            </div>
            <ProgressBar
              value={checklist.percent}
              max={100}
              tone={checklist.complete ? "success" : "accent"}
            />
            <div className="chapter-hero-meta">
              <span>
                <Icon name="zap" size={13} /> {cp.xpEarned} XP earned
              </span>
              <span>
                <Icon name="trophy" size={13} /> +{chapter.xpReward} on
                completion
              </span>
            </div>
          </div>
        </div>

        <nav className="tab-bar" role="tablist" aria-label="Chapter sections">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            const done =
              (t.id === "learn" && checklist.theory) ||
              (t.id === "examples" && checklist.examples) ||
              (t.id === "code" && checklist.challenges) ||
              (t.id === "quiz" && checklist.quiz) ||
              (t.id === "fun" && checklist.funTask) ||
              (t.id === "recap" && checklist.recap);
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tab-btn ${active ? "tab-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {active && (
                  <motion.span
                    layoutId="chapter-tab"
                    className="tab-active-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon name={done ? "check" : t.icon} size={15} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeTab}
          className="chapter-tab-panel"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          {activeTab === "learn" && <TheoryTab chapter={chapter} />}
          {activeTab === "examples" && (
            <div className="examples-list">
              {chapter.examples.map((_, i) => (
                <ExampleCard key={i} chapter={chapter} index={i} />
              ))}
            </div>
          )}
          {activeTab === "code" && (
            <div className="challenges-list">
              <p className="tab-intro muted">
                Match the expected output to solve each challenge. Try it
                yourself first — hints are there if you get stuck.
              </p>
              {chapter.challenges.map((_, i) => (
                <ChallengeItem key={i} chapter={chapter} index={i} />
              ))}
            </div>
          )}
          {activeTab === "quiz" && <QuizTab chapter={chapter} />}
          {activeTab === "fun" && <FunTaskTab chapter={chapter} />}
          {activeTab === "recap" && <RecapTab chapter={chapter} />}
        </motion.section>
      </AnimatePresence>

      <footer className="chapter-footer-nav">
        {prevChapter ? (
          <Link to={`/chapter/${prevChapter.id}`} className="footer-nav-link">
            <Icon name="arrowLeft" size={15} />
            <span>
              <small>Previous</small>
              {prevChapter.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextChapter && (
          <Link
            to={`/chapter/${nextChapter.id}`}
            className="footer-nav-link footer-nav-next"
          >
            <span>
              <small>Next</small>
              {nextChapter.title}
            </span>
            <Icon name="arrowRight" size={15} />
          </Link>
        )}
      </footer>
    </div>
  );
}

export function isChallengeMatch(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected);
}
