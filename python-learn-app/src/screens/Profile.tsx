import { Link } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import {
  CHAPTERS,
  BADGES,
  getChapterProgressPercent,
  getLevelProgress,
} from "../data/chapters";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import type { IconName } from "../components/Icon";
import ProgressBar from "../components/ProgressBar";
import { generateCertificate, downloadCertificate } from "../utils/certificate";
import { getDateKey } from "../utils/date";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function Profile() {
  const { progress, bossLevel } = useAppStore();
  const level = getLevelProgress(progress.totalXP);

  const allChaptersDone = CHAPTERS.every((ch) =>
    progress.completedChapters.includes(ch.id),
  );
  const bossDone = bossLevel.defeated;

  const today = new Date();
  const xpDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    const key = getDateKey(d);
    return {
      key,
      label: WEEKDAY_LABELS[d.getDay()],
      value: progress.xpHistory[key] ?? 0,
    };
  });
  const maxBar = Math.max(...xpDays.map((d) => d.value), 1);
  const weekTotal = xpDays.reduce((sum, d) => sum + d.value, 0);

  const calendarDays = Array.from({ length: 28 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (27 - i));
    const key = getDateKey(d);
    const active =
      (progress.xpHistory[key] ?? 0) > 0 || progress.lastActiveDate === key;
    return { key, active };
  });

  const handleCert = (type: "core" | "boss") => {
    const canvas = generateCertificate({
      name: "Player",
      type,
      totalXP: progress.totalXP,
      date: new Date().toLocaleDateString(),
    });
    downloadCertificate(canvas, `pyquest-${type}-certificate`);
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Your journey"
        title="Profile"
        subtitle="Your level, streak, badges and chapter mastery — all stored on this device."
      />

      <div className="profile-stack">
        <section className="card profile-hero">
          <div className="profile-avatar">{level.level}</div>
          <div className="profile-hero-body">
            <p className="profile-hero-title">Level {level.level} Pythonista</p>
            <ProgressBar
              value={level.current}
              max={level.required}
              label={`${level.current}/${level.required} XP to next level`}
            />
            <p className="profile-hero-meta">
              {progress.totalXP} total XP · {progress.completedChapters.length}/
              {CHAPTERS.length} chapters completed
            </p>
          </div>
        </section>

        <div className="stats-grid">
          <div className="card stat-card">
            <p className="stat-label">
              <Icon name="bolt" size={13} />
              Level
            </p>
            <p className="stat-value tone-accent">{level.level}</p>
            <p className="stat-sub">{progress.totalXP} total XP</p>
          </div>
          <div className="card stat-card">
            <p className="stat-label">
              <Icon name="flame" size={13} />
              Streak
            </p>
            <p className="stat-value tone-gold">{progress.streak}</p>
            <p className="stat-sub">
              {progress.streak === 1 ? "day in a row" : "days in a row"}
            </p>
          </div>
          <div className="card stat-card">
            <p className="stat-label">
              <Icon name="check" size={13} />
              Challenges solved
            </p>
            <p className="stat-value tone-cyan">
              {Object.values(progress.chapterProgress).reduce(
                (sum, cp) => sum + cp.challengesCompleted.length,
                0,
              )}
            </p>
            <p className="stat-sub">across all chapters</p>
          </div>
          <div className="card stat-card">
            <p className="stat-label">
              <Icon name="award" size={13} />
              Badges
            </p>
            <p className="stat-value">
              {progress.badges.length}/{BADGES.length}
            </p>
            <p className="stat-sub">unlocked</p>
          </div>
        </div>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">XP growth · last 7 days</h2>
            <span className="section-note">{weekTotal} XP this week</span>
          </div>
          <div
            className="chart"
            role="img"
            aria-label={`XP earned over the last 7 days: ${weekTotal} XP total`}
          >
            {xpDays.map((d) => (
              <div className="chart-col" key={d.key}>
                <div className="chart-bar-wrap">
                  <div
                    className={`chart-bar${d.value === 0 ? " is-zero" : ""}`}
                    style={{ height: `${(d.value / maxBar) * 100}%` }}
                  />
                </div>
                <span className="chart-value">
                  {d.value > 0 ? d.value : ""}
                </span>
                <span className="chart-label">{d.label}</span>
              </div>
            ))}
          </div>
          {weekTotal === 0 && (
            <p className="chart-empty">
              No XP earned in the last 7 days yet. Finish a lesson or challenge
              to start the chart.
            </p>
          )}
        </section>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Badges</h2>
            <span className="section-note">
              {progress.badges.length} earned
            </span>
          </div>
          <div className="badge-grid">
            {BADGES.map((badge) => {
              const earned = progress.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`badge-item${earned ? " is-earned" : ""}`}
                  title={badge.description}
                >
                  <Icon
                    name={(earned ? badge.icon : "lock") as IconName}
                    size={20}
                  />
                  <span className="badge-name">{badge.name}</span>
                  <span className="badge-state">
                    {earned ? "Earned" : "Locked"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Chapter mastery</h2>
            <span className="section-note">Tap a chapter to continue</span>
          </div>
          <div className="mastery-grid">
            {CHAPTERS.map((ch) => {
              const done = progress.completedChapters.includes(ch.id);
              const pct = getChapterProgressPercent(
                progress.chapterProgress[ch.id],
              );
              const cls = done ? " is-complete" : pct > 0 ? " is-progress" : "";
              return (
                <Link
                  key={ch.id}
                  to={`/chapter/${ch.id}`}
                  className={`mastery-tile${cls}`}
                  title={`${ch.title} — ${pct}%`}
                >
                  {done ? (
                    <Icon name="check" size={14} />
                  ) : pct > 0 ? (
                    `${pct}%`
                  ) : (
                    ch.index + 1
                  )}
                  <small>Ch {ch.index + 1}</small>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Activity · last 4 weeks</h2>
            <span className="section-note">{progress.streak} day streak</span>
          </div>
          <div
            className="calendar-grid"
            aria-label="Activity over the last 28 days"
          >
            {calendarDays.map((d) => (
              <span
                key={d.key}
                className={`calendar-cell${d.active ? " is-active" : ""}`}
                title={`${d.key}${d.active ? " — active" : ""}`}
              />
            ))}
          </div>
          <p className="calendar-legend">
            <span className="legend-dot" />
            Active day (earned XP or opened the app)
          </p>
        </section>

        {bossLevel.unlocked && (
          <Link to="/boss" className="card card-interactive link-card-row">
            <span className="link-card-icon">
              <Icon name="gamepad" size={20} />
            </span>
            <span>
              <span className="link-card-title">Boss Project</span>
              <span className="link-card-sub">
                Level {bossLevel.currentBossLevel}/10
                {bossDone ? " · defeated" : " · in progress"}
              </span>
            </span>
            <Icon name="chevronRight" size={17} className="push-right" />
          </Link>
        )}

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Certificates</h2>
            <span className="section-note">Download as PNG</span>
          </div>
          <div className="cert-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => handleCert("core")}
              disabled={!allChaptersDone}
            >
              <Icon name="award" size={16} />
              {allChaptersDone
                ? "Core Curriculum certificate"
                : "Core Curriculum (finish all chapters)"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => handleCert("boss")}
              disabled={!bossDone}
            >
              <Icon name="trophy" size={16} />
              {bossDone
                ? "Boss Conqueror certificate"
                : "Boss Conqueror (defeat the boss)"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
