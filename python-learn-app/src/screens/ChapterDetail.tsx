import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import {
  CHAPTERS,
  getChapterById,
  getChapterProgressPercent,
  isChapterComplete,
} from "../data/chapters";
import PageHeader from "../components/PageHeader";
import ChallengeCard from "../components/ChallengeCard";
import QuizQuestion from "../components/QuizQuestion";
import FunTaskCard from "../components/FunTaskCard";
import ProgressBar from "../components/ProgressBar";
import Icon from "../components/Icon";
import { runPythonCode } from "../utils/pyodide";

type Tab = "theory" | "examples" | "challenges" | "quiz" | "funtask";

export function ChapterDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    progress,
    completeTheory,
    completeChallenge,
    setQuizScore,
    completeFunTask,
    markChapterComplete,
  } = useAppStore();

  const chapter = id ? getChapterById(id) : undefined;
  const [tab, setTab] = useState<Tab>("theory");
  const [theoryPage, setTheoryPage] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setTab("theory");
    setTheoryPage(0);
    setQuizAnswers([]);
    setQuizSubmitted(false);
  }, [id]);

  const cp = chapter ? progress.chapterProgress[chapter.id] : undefined;
  const chPct = getChapterProgressPercent(cp);
  const allComplete = isChapterComplete(cp);

  useEffect(() => {
    if (chapter && allComplete) {
      markChapterComplete(chapter.id);
    }
  }, [chapter, allComplete, markChapterComplete]);

  const theoryText = useMemo(() => {
    if (!chapter) return "";
    return (
      chapter.theory[Math.min(theoryPage, chapter.theory.length - 1)]
        ?.content ?? ""
    );
  }, [chapter, theoryPage]);

  if (!chapter) {
    return (
      <div className="page">
        <div className="card empty-state">
          <p className="empty-title">Chapter not found</p>
          <p className="empty-text">The chapter “{id}” does not exist.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/chapters")}
          >
            <Icon name="arrowLeft" size={15} />
            Back to Chapters
          </button>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "theory", label: "Theory" },
    { key: "examples", label: "Examples" },
    { key: "challenges", label: `Challenges (${chapter.challenges.length})` },
    { key: "quiz", label: `Quiz (${chapter.quiz.length})` },
    { key: "funtask", label: "Fun Task" },
  ];

  const quizCorrect = quizAnswers.filter(Boolean).length;
  const quizPct =
    quizAnswers.length > 0
      ? Math.round((quizCorrect / quizAnswers.length) * 100)
      : 0;

  const handleQuizSubmit = () => {
    if (quizAnswers.length === 0) return;
    setQuizScore(chapter.id, quizPct);
    setQuizSubmitted(true);
  };

  const currentTheory =
    chapter.theory[Math.min(theoryPage, chapter.theory.length - 1)];
  const isLastTheoryPage = theoryPage >= chapter.theory.length - 1;
  const nextChapter = CHAPTERS.find((c) => c.index === chapter.index + 1);

  return (
    <div className="page">
      <PageHeader
        back={{ to: "/chapters", label: "Chapters" }}
        eyebrow={`Chapter ${chapter.index + 1}`}
        title={chapter.title}
        subtitle={`${chapter.theory.length} lessons · ${chapter.examples.length} examples · ${chapter.challenges.length} challenges · +${chapter.xpReward} XP`}
        actions={
          <span className={`tag${allComplete ? " tag-accent" : " tag-muted"}`}>
            {allComplete ? "Completed" : `${chPct}% complete`}
          </span>
        }
      />

      {chapter.isBossCheckpoint && (
        <div className="boss-banner" role="note">
          <Icon name="gamepad" size={17} />
          Boss checkpoint — master this chapter to proceed.
        </div>
      )}

      <div className="card chapter-summary">
        <ProgressBar value={chPct} max={100} label="Completion" thick />
      </div>

      <div className="tabs" role="tablist" aria-label="Chapter sections">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className="tab"
            onClick={() => {
              setTab(t.key);
              setQuizAnswers([]);
              setQuizSubmitted(false);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "theory" && currentTheory && (
        <div className="tab-panel">
          <article className="card lesson-card">
            <div className="section-head">
              <h2 className="lesson-title">{currentTheory.title}</h2>
              <span className="lesson-count">
                Lesson {theoryPage + 1} of {chapter.theory.length}
              </span>
            </div>
            <div className="prose">
              {theoryText.split(/\n{2,}/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {currentTheory.codeExample && (
              <pre className="code-block" style={{ marginTop: 14 }}>
                <code>{currentTheory.codeExample}</code>
              </pre>
            )}
            <div className="lesson-nav">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={theoryPage === 0}
                onClick={() => setTheoryPage((p) => Math.max(0, p - 1))}
              >
                <Icon name="arrowLeft" size={15} />
                Previous
              </button>
              <span className="lesson-count">
                {theoryPage + 1} / {chapter.theory.length}
              </span>
              {!isLastTheoryPage ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    setTheoryPage((p) =>
                      Math.min(chapter.theory.length - 1, p + 1),
                    )
                  }
                >
                  Next lesson
                  <Icon name="arrowRight" size={15} />
                </button>
              ) : cp?.theoryDone ? (
                <span className="tag tag-accent">
                  <Icon name="check" size={12} />
                  Theory done
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => completeTheory(chapter.id)}
                >
                  <Icon name="check" size={15} />
                  Mark theory complete (+50 XP)
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {tab === "examples" && (
        <div className="tab-panel">
          {chapter.examples.map((ex, i) => (
            <article key={i} className="card lesson-card">
              <h3 className="example-title">{ex.title}</h3>
              <p className="example-desc">{ex.description}</p>
              <pre className="code-block example-code">
                <code>{ex.code}</code>
              </pre>
              <div className="output-block">
                <p className="output-label">Output</p>
                <pre>{ex.output}</pre>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === "challenges" && (
        <div className="tab-panel">
          {chapter.challenges.map((challenge, i) => (
            <ChallengeCard
              key={`${chapter.id}-${i}`}
              challenge={challenge}
              index={i}
              completed={
                cp?.challengesCompleted.includes(`${chapter.id}-${i}`) ?? false
              }
              onRun={(code) => runPythonCode(code)}
              onComplete={() =>
                completeChallenge(chapter.id, `${chapter.id}-${i}`)
              }
            />
          ))}
        </div>
      )}

      {tab === "quiz" && (
        <div className="tab-panel">
          {chapter.quiz.map((q, i) => (
            <QuizQuestion
              key={`${chapter.id}-q-${i}`}
              question={q}
              onAnswer={(correct) =>
                setQuizAnswers((prev) => [...prev, correct])
              }
              disabled={quizSubmitted}
            />
          ))}
          {!quizSubmitted &&
            quizAnswers.length === chapter.quiz.length &&
            chapter.quiz.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleQuizSubmit}
              >
                <Icon name="check" size={16} />
                Submit quiz ({quizCorrect}/{quizAnswers.length})
              </button>
            )}
          {quizSubmitted && (
            <div className="card quiz-summary">
              <p className="quiz-summary-score">
                {quizCorrect}/{quizAnswers.length} correct · {quizPct}%
              </p>
              <p className="quiz-summary-xp">
                Quiz score saved
                {cp?.quizScore ? ` · best ${cp.quizScore}%` : ""}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === "funtask" && (
        <div className="tab-panel">
          <FunTaskCard
            funTask={chapter.funTask}
            completed={cp?.funTaskDone ?? false}
            onStart={() => completeFunTask(chapter.id)}
          />
          {cp?.funTaskDone && (
            <div className="card quiz-summary">
              <p className="quiz-summary-score">Fun task completed</p>
              <p className="quiz-summary-xp">+{chapter.xpReward} XP earned</p>
            </div>
          )}
        </div>
      )}

      {allComplete && (
        <div className="card defeat-card" style={{ marginTop: 18 }}>
          <p className="defeat-title">Chapter complete</p>
          <p className="defeat-text">
            {chapter.xpReward} XP chapter reward earned. Keep the streak going.
          </p>
          {nextChapter ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuizAnswers([]);
                setQuizSubmitted(false);
                navigate(`/chapter/${nextChapter.id}`);
              }}
            >
              Next chapter: {nextChapter.title}
              <Icon name="arrowRight" size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/chapters")}
            >
              Back to Chapters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
