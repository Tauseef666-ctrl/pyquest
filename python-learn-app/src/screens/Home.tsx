import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import {
  CHAPTERS,
  getChapterProgressPercent,
  getLevelProgress,
} from "../data/chapters";
import { getDateKey } from "../utils/date";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import ProgressBar from "../components/ProgressBar";

const KONAMI_SEQ = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function Home() {
  const navigate = useNavigate();
  const { progress, bossLevel, setEasterEggUnlocked, updateStreak } =
    useAppStore();
  const [showEasterNotif, setShowEasterNotif] = useState(false);
  const seqRef = useRef<string[]>([]);

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      seqRef.current = [...seqRef.current.slice(-9), e.key];
      if (
        seqRef.current.length === 10 &&
        seqRef.current.every((k, i) => k === KONAMI_SEQ[i])
      ) {
        setEasterEggUnlocked();
        setShowEasterNotif(true);
        seqRef.current = [];
        setTimeout(() => setShowEasterNotif(false), 4000);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setEasterEggUnlocked]);

  const level = getLevelProgress(progress.totalXP);
  const currentChapter =
    CHAPTERS.find((c) => c.id === progress.currentChapter) || CHAPTERS[0];
  const cp = progress.chapterProgress[currentChapter.id];
  const chPct = getChapterProgressPercent(cp);
  const dailyGoalDone = progress.lastActiveDate === getDateKey();
  const doneCount = progress.completedChapters.length;

  return (
    <div className="page home-stack">
      <PageHeader
        eyebrow="PyQuest · learn + code"
        title={`Welcome back, Level ${level.level} Pythonista`}
        subtitle="Follow a guided chapter or open My Python to write and run your own code on the phone."
        actions={
          <Link to="/playground" className="btn btn-primary">
            <Icon name="sparkles" size={16} />
            Open My Python
          </Link>
        }
      />

      <div className="stats-grid">
        <div className="card stat-card">
          <p className="stat-label">
            <Icon name="bolt" size={13} />
            Level
          </p>
          <p className="stat-value tone-accent">{level.level}</p>
          <ProgressBar value={level.current} max={level.required} thin />
          <p className="stat-sub">
            {level.current}/{level.required} XP to next level
          </p>
        </div>
        <div className="card stat-card">
          <p className="stat-label">
            <Icon name="flame" size={13} />
            Streak
          </p>
          <p className="stat-value tone-cyan">{progress.streak}</p>
          <p className="stat-sub">
            {progress.streak === 1 ? "day in a row" : "days in a row"}
          </p>
        </div>
        <div className="card stat-card">
          <p className="stat-label">
            <Icon name="star" size={13} />
            Total XP
          </p>
          <p className="stat-value tone-gold">{progress.totalXP}</p>
          <p className="stat-sub">earned across quests</p>
        </div>
        <div className="card stat-card">
          <p className="stat-label">
            <Icon name="book" size={13} />
            Chapters
          </p>
          <p className="stat-value">
            {doneCount}/{CHAPTERS.length}
          </p>
          <p className="stat-sub">completed</p>
        </div>
      </div>

      <div className="home-main">
        <section className="card continue-card">
          <div className="continue-head">
            <div>
              <p className="page-eyebrow">Continue learning</p>
              <h2 className="continue-title">{currentChapter.title}</h2>
            </div>
            <span className="chapter-pill">
              Chapter {currentChapter.index + 1} · {chPct}%
            </span>
          </div>
          <p className="continue-meta">
            {currentChapter.theory.length} lessons ·{" "}
            {currentChapter.challenges.length} challenges · +
            {currentChapter.xpReward} XP
          </p>
          <ProgressBar value={chPct} max={100} label="Chapter progress" />
          <div className="continue-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate(`/chapter/${currentChapter.id}`)}
            >
              <Icon name="play" size={15} />
              Resume chapter
            </button>
            <Link to="/chapters" className="btn btn-secondary">
              All chapters
            </Link>
          </div>
        </section>

        <section className="card daily-goal">
          <div className="goal-row">
            <span className="goal-icon">
              <Icon name="target" size={20} />
            </span>
            <div>
              <p className="goal-title">Daily goal</p>
              <p className="goal-desc">
                Complete 1 challenge or run code in My Python today.
              </p>
            </div>
          </div>
          <span className={`goal-status${dailyGoalDone ? " is-done" : ""}`}>
            <Icon name={dailyGoalDone ? "check" : "clock"} size={13} />
            {dailyGoalDone ? "Done for today" : "Not done yet"}
          </span>
        </section>
      </div>

      <section>
        <div className="section-head">
          <h2 className="section-title">Jump back in</h2>
          <span className="section-note">Pick a mode that fits your mood</span>
        </div>
        <div className="quick-grid">
          <Link to="/playground" className="card card-interactive quick-card">
            <span className="quick-icon">
              <Icon name="sparkles" size={19} />
            </span>
            <span className="quick-body">
              <span className="quick-title">My Python</span>
              <span className="quick-desc">
                Write, run & save your own code
              </span>
            </span>
            <Icon name="chevronRight" size={17} className="quick-arrow" />
          </Link>
          <Link to="/practice" className="card card-interactive quick-card">
            <span className="quick-icon">
              <Icon name="code" size={19} />
            </span>
            <span className="quick-body">
              <span className="quick-title">Practice Arena</span>
              <span className="quick-desc">
                Random, timed, daily & white-hat drills
              </span>
            </span>
            <Icon name="chevronRight" size={17} className="quick-arrow" />
          </Link>
          <Link to="/skilltree" className="card card-interactive quick-card">
            <span className="quick-icon">
              <Icon name="tree" size={19} />
            </span>
            <span className="quick-body">
              <span className="quick-title">Skill Tree</span>
              <span className="quick-desc">See every chapter at a glance</span>
            </span>
            <Icon name="chevronRight" size={17} className="quick-arrow" />
          </Link>
          {bossLevel.unlocked ? (
            <Link to="/boss" className="card card-interactive quick-card">
              <span className="quick-icon">
                <Icon name="gamepad" size={19} />
              </span>
              <span className="quick-body">
                <span className="quick-title">Boss Level</span>
                <span className="quick-desc">
                  Build a project · level {bossLevel.currentBossLevel}/10
                </span>
              </span>
              <Icon name="chevronRight" size={17} className="quick-arrow" />
            </Link>
          ) : (
            <div className="card quick-card card-locked">
              <span className="quick-icon">
                <Icon name="lock" size={19} />
              </span>
              <span className="quick-body">
                <span className="quick-title">Boss Level</span>
                <span className="quick-desc">
                  {doneCount >= 3
                    ? "Unlock from a chapter checkpoint"
                    : "Complete chapters to unlock"}
                </span>
              </span>
            </div>
          )}
        </div>
      </section>

      {showEasterNotif && (
        <div className="toast" role="status">
          <button
            type="button"
            className="card toast-card"
            style={{ width: "100%", textAlign: "left" }}
            onClick={() => navigate("/chapter/easter-egg")}
          >
            <span className="toast-icon">
              <Icon name="sparkles" size={18} />
            </span>
            <span>
              <span className="toast-title">Secret chapter unlocked</span>
              <span className="toast-text">Tap to begin the hidden quest</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
