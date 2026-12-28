import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  CHAPTERS,
  getLevelProgress,
  isChapterComplete,
  normalizeChapterProgress,
} from "../data/chapters";
import { BOSSES } from "../data/bosses";
import { BADGE_CATALOG } from "../data/achievements";
import type { CertificateRecord } from "../data/types";
import { certificateEligible, useAppStore } from "../store/appStore";
import {
  certificateTitle,
  downloadCertificate,
  generateCertificate,
} from "../utils/certificate";
import { getDateKey } from "../utils/date";
import Icon, { type IconName } from "../components/Icon";
import {
  AnimatedNumber,
  Button,
  Card,
  Pill,
  ProgressBar,
  RingProgress,
  SectionHeader,
} from "../components/ui";
import { ActivityCalendar, XPBarChart } from "../components/Charts";

const CERT_TYPES: {
  type: CertificateRecord["type"];
  title: string;
  desc: string;
  icon: IconName;
}[] = [
  {
    type: "core",
    title: "Core Curriculum",
    desc: "Complete all 24 core chapters.",
    icon: "award",
  },
  {
    type: "mastery",
    title: "Mastery Track",
    desc: "Complete all 10 advanced mastery chapters.",
    icon: "star",
  },
  {
    type: "bosses",
    title: "Boss Arena Conqueror",
    desc: "Defeat all five bosses, including the Game Maker.",
    icon: "trophy",
  },
];

const TIER_TONE: Record<string, "yellow" | "accent" | "success" | "danger"> = {
  bronze: "yellow",
  silver: "accent",
  gold: "yellow",
  boss: "danger",
};

export default function Profile() {
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const issueCertificate = useAppStore((s) => s.issueCertificate);
  const reduce = useReducedMotion();

  const level = getLevelProgress(progress.totalXP);
  const completed = CHAPTERS.filter((c) =>
    isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
  ).length;
  const bossesDefeated = BOSSES.filter(
    (b) => progress.bosses[b.id]?.defeated,
  ).length;
  const accuracy =
    progress.practiceStats.answered > 0
      ? Math.round(
          (progress.practiceStats.correct / progress.practiceStats.answered) *
            100,
        )
      : 0;
  const earnedSet = new Set(progress.badges);
  const earnedCount = BADGE_CATALOG.filter((b) => earnedSet.has(b.id)).length;

  function handleIssue(type: CertificateRecord["type"]) {
    const record = issueCertificate(type);
    if (record) {
      const canvas = generateCertificate({
        name: record.name || settings.profileName || "Learner",
        type: record.type,
        totalXP: record.xp,
        date: record.date,
        id: record.id,
      });
      downloadCertificate(canvas, `pyquest-${record.type}-certificate.png`);
    }
  }

  function handleDownload(record: CertificateRecord) {
    const canvas = generateCertificate({
      name: record.name || "Learner",
      type: record.type,
      totalXP: record.xp,
      date: record.date,
      id: record.id,
    });
    downloadCertificate(canvas, `pyquest-${record.type}-certificate.png`);
  }

  return (
    <div className="profile-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Player profile</span>
          <h1>{settings.profileName || "Learner"}</h1>
          <p className="muted">
            Level {level.level} · {level.title} · {progress.streak}-day streak
          </p>
        </div>
        <div className="page-head-stats">
          <Link to="/settings" className="btn btn-secondary btn-sm">
            <Icon name="edit" size={15} />
            <span>Edit profile</span>
          </Link>
        </div>
      </header>

      <div className="profile-top-grid">
        <Card className="profile-level-card">
          <div className="profile-level-main">
            <RingProgress
              value={level.percent}
              size={112}
              stroke={10}
              tone="yellow"
              ariaLabel={`Level ${level.level}, ${level.percent}% to next level`}
            >
              <div className="hero-ring-text">
                <small>LV</small>
                <strong>{level.level}</strong>
              </div>
            </RingProgress>
            <div>
              <span className="eyebrow">Current rank</span>
              <h2>{level.title}</h2>
              <p className="muted small">
                <AnimatedNumber value={progress.totalXP} /> total XP ·{" "}
                {level.needed - level.intoLevel} XP to level {level.level + 1}
              </p>
            </div>
          </div>
          <ProgressBar
            value={level.intoLevel}
            max={level.needed}
            tone="yellow"
          />
        </Card>

        <Card className="profile-stats-card">
          <div className="profile-stat-grid">
            <div className="profile-stat">
              <span className="profile-stat-icon">
                <Icon name="book" size={18} />
              </span>
              <strong>
                {completed}/{CHAPTERS.length}
              </strong>
              <span>Chapters</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon yellow">
                <Icon name="flame" size={18} />
              </span>
              <strong>{progress.streak} days</strong>
              <span>Current streak</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon violet">
                <Icon name="sword" size={18} />
              </span>
              <strong>
                {bossesDefeated}/{BOSSES.length}
              </strong>
              <span>Bosses</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon green">
                <Icon name="target" size={18} />
              </span>
              <strong>{accuracy}%</strong>
              <span>Practice accuracy</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="profile-charts-grid">
        <Card className="chart-card">
          <SectionHeader
            title="Last 7 days"
            subtitle="XP earned each day"
            icon="trending"
          />
          <XPBarChart xpHistory={progress.xpHistory} days={7} />
        </Card>
        <Card className="chart-card">
          <SectionHeader
            title="Activity"
            subtitle="Last 28 days of practice"
            icon="calendar"
          />
          <ActivityCalendar xpHistory={progress.xpHistory} />
        </Card>
      </div>

      <section className="profile-section">
        <SectionHeader
          title="Badges"
          subtitle={`${earnedCount} of ${BADGE_CATALOG.length} unlocked`}
          icon="medal"
        />
        <div className="badge-grid">
          {BADGE_CATALOG.map((badge, i) => {
            const earned = earnedSet.has(badge.id);
            return (
              <motion.div
                key={badge.id}
                className={`badge-card card ${earned ? "badge-earned" : "badge-locked"}`}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.min(i * 0.015, 0.3) }}
                title={badge.description}
              >
                <span
                  className={`badge-icon badge-tier-${badge.tier}`}
                  aria-hidden="true"
                >
                  <Icon
                    name={earned ? (badge.icon as IconName) : "lock"}
                    size={20}
                  />
                </span>
                <div className="badge-text">
                  <strong>{badge.name}</strong>
                  <span>{badge.description}</span>
                </div>
                <Pill tone={earned ? TIER_TONE[badge.tier] : "neutral"}>
                  {badge.tier}
                </Pill>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="profile-section">
        <SectionHeader
          title="Certificates"
          subtitle="Issued offline as a downloadable PNG"
          icon="award"
        />
        <div className="cert-grid">
          {CERT_TYPES.map((c) => {
            const eligible = certificateEligible(progress, c.type);
            const record = progress.certificates.find((r) => r.type === c.type);
            return (
              <Card
                key={c.type}
                className={`cert-card ${eligible ? "cert-eligible" : "cert-locked"}`}
              >
                <span className="cert-icon">
                  <Icon name={c.icon} size={22} />
                </span>
                <h3>{c.title}</h3>
                <p className="muted small">{c.desc}</p>
                {record ? (
                  <>
                    <p className="cert-meta">
                      Issued {record.date} · {record.id}
                    </p>
                    <div className="cert-actions">
                      <Button
                        size="sm"
                        icon="download"
                        onClick={() => handleDownload(record)}
                      >
                        Download PNG
                      </Button>
                      <span className="cert-name">to {record.name}</span>
                    </div>
                  </>
                ) : eligible ? (
                  <div className="cert-actions">
                    <Button
                      size="sm"
                      variant="yellow"
                      icon="award"
                      onClick={() => handleIssue(c.type)}
                    >
                      Issue &amp; download
                    </Button>
                  </div>
                ) : (
                  <div className="cert-actions">
                    <Pill tone="neutral" icon="lock">
                      Not eligible yet
                    </Pill>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      <section className="profile-section">
        <SectionHeader
          title="Study snapshot"
          subtitle="Your review queue and notes"
          icon="brain"
          action={
            <Link to="/study" className="inline-link">
              Open study hub <Icon name="arrowRight" size={15} />
            </Link>
          }
        />
        <div className="profile-snapshot-grid">
          <Card className="snapshot-card">
            <span className="snapshot-icon">
              <Icon name="repeat" size={20} />
            </span>
            <div>
              <strong>
                {Object.keys(progress.flashcards).length} cards reviewed
              </strong>
              <p className="muted small">
                {progress.quizMissed.length} missed quiz question
                {progress.quizMissed.length === 1 ? "" : "s"} to revisit
              </p>
            </div>
            <Link
              to="/practice?mode=missed"
              className="btn btn-secondary btn-sm"
            >
              Review <Icon name="arrowRight" size={15} />
            </Link>
          </Card>
          <Card className="snapshot-card">
            <span className="snapshot-icon yellow">
              <Icon name="note" size={20} />
            </span>
            <div>
              <strong>{progress.notes.length} notes saved</strong>
              <p className="muted small">
                Best streak {progress.longestStreak} day
                {progress.longestStreak === 1 ? "" : "s"} · Since{" "}
                {progress.lastActiveDate ?? getDateKey()}
              </p>
            </div>
            <Link to="/study?tab=notes" className="btn btn-secondary btn-sm">
              Notes <Icon name="arrowRight" size={15} />
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
