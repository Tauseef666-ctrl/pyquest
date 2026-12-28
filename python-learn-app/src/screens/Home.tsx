import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  CHAPTERS,
  MODULES,
  chapterChecklist,
  getCourseProgress,
  getLevelProgress,
  getModuleChapters,
  isChapterComplete,
  normalizeChapterProgress,
  nextIncompleteChapter,
} from "../data/chapters";
import { BOSSES, isBossUnlocked } from "../data/bosses";
import {
  DAILY_QUESTS,
  PRACTICE_CHALLENGES,
  pickDailyChallenge,
  questProgress,
} from "../data/practice";
import { flashcardDueCount, useAppStore, weekXP } from "../store/appStore";
import { getDateKey, getWeekKey } from "../utils/date";
import Icon, { type IconName } from "../components/Icon";
import {
  AnimatedNumber,
  Button,
  Card,
  Pill,
  ProgressBar,
  RingProgress,
  SectionHeader,
  Stagger,
  StaggerItem,
} from "../components/ui";

export default function Home() {
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const claimWeeklyReward = useAppStore((s) => s.claimWeeklyReward);
  const reduce = useReducedMotion();

  const today = getDateKey();
  const level = getLevelProgress(progress.totalXP);
  const coursePct = getCourseProgress(progress);
  const nextChapter = nextIncompleteChapter(progress);
  const nextCp = normalizeChapterProgress(progress.chapters[nextChapter.id]);
  const nextChecklist = chapterChecklist(nextChapter, nextCp);
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const week = weekXP(progress, today);
  const weeklyGoal = settings.weeklyGoalXP;
  const claimedThisWeek = progress.weeklyRewardWeek === getWeekKey();
  const completedChapters = CHAPTERS.filter((c) =>
    isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
  ).length;

  const dailyItem = progress.dailyChallenge.itemId
    ? PRACTICE_CHALLENGES.find((p) => p.id === progress.dailyChallenge.itemId)
    : null;
  const challenge = dailyItem ?? pickDailyChallenge(today);
  const dailyDone =
    progress.dailyChallenge.date === today && progress.dailyChallenge.done;

  const dueCount = flashcardDueCount(progress);
  const nextBoss =
    BOSSES.find((b) => !progress.bosses[b.id]?.defeated) ??
    BOSSES[BOSSES.length - 1];
  const nextBossUnlocked = isBossUnlocked(nextBoss, progress);
  const bossesDefeated = BOSSES.filter(
    (b) => progress.bosses[b.id]?.defeated,
  ).length;

  return (
    <div className="home-screen">
      <Stagger className="home-hero-grid">
        <StaggerItem>
          <Card className="hero-card">
            <div className="hero-top">
              <div>
                <span className="eyebrow">{greeting}</span>
                <h1 className="hero-title">
                  {settings.profileName || "Learner"}, ready for today&apos;s
                  quest?
                </h1>
                <p className="hero-sub">
                  {completedChapters} of {CHAPTERS.length} chapters complete ·{" "}
                  {progress.streak}-day streak
                </p>
              </div>
              <div className="hero-ring">
                <RingProgress
                  value={level.percent}
                  size={96}
                  stroke={8}
                  ariaLabel={`Level ${level.level}, ${level.percent}% to next level`}
                >
                  <div className="hero-ring-text">
                    <small>LV</small>
                    <strong>{level.level}</strong>
                  </div>
                </RingProgress>
              </div>
            </div>

            <div className="hero-level-row">
              <div>
                <span className="hero-level-title">{level.title}</span>
                <span className="hero-level-xp">
                  <AnimatedNumber value={progress.totalXP} /> XP total ·{" "}
                  {level.needed - level.intoLevel} XP to level {level.level + 1}
                </span>
              </div>
              <Pill tone="yellow" icon="zap">
                Lv {level.level}
              </Pill>
            </div>
            <ProgressBar
              value={level.intoLevel}
              max={level.needed}
              tone="yellow"
            />

            <div className="hero-cta-row">
              <Link to={`/chapter/${nextChapter.id}`} className="hero-cta-main">
                <Button icon="play" size="lg" variant="primary">
                  {nextCp.theoryRead.length +
                    nextCp.challengesDone.length +
                    (nextCp.quizPassed ? 1 : 0) >
                  0
                    ? "Continue learning"
                    : "Start learning"}
                </Button>
              </Link>
              <div className="hero-next-info">
                <span className="eyebrow">
                  Next up · Chapter {nextChapter.index + 1}
                </span>
                <strong>{nextChapter.title}</strong>
                <span className="hero-next-meta">
                  {nextChecklist.percent}% complete
                </span>
              </div>
            </div>
            <div className="hero-progress-line">
              <ProgressBar value={coursePct} max={100} height={6} />
              <span>Course {coursePct}%</span>
            </div>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <div className="home-side-stack">
            <Card className="daily-challenge-card">
              <div className="card-head-row">
                <div className="card-head-icon yellow">
                  <Icon name="target" size={18} />
                </div>
                <div>
                  <span className="eyebrow">Daily challenge</span>
                  <h3>{challenge?.prompt.split(".")[0] ?? "Practice today"}</h3>
                </div>
              </div>
              <p className="muted small">
                {dailyDone
                  ? "Solved today — come back tomorrow for a fresh challenge."
                  : "Solve it once per day for +50 XP."}
              </p>
              <div className="card-foot-row">
                <Pill
                  tone={dailyDone ? "success" : "yellow"}
                  icon={dailyDone ? "check" : "zap"}
                >
                  {dailyDone ? "Completed" : "+50 XP"}
                </Pill>
                <Link to="/practice?mode=daily" className="inline-link">
                  {dailyDone ? "View challenge" : "Open challenge"}
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </Card>

            <Card className="weekly-goal-card">
              <div className="card-head-row">
                <div className="card-head-icon">
                  <Icon name="trending" size={18} />
                </div>
                <div className="grow">
                  <span className="eyebrow">Weekly goal</span>
                  <h3>
                    {week} / {weeklyGoal} XP
                  </h3>
                </div>
              </div>
              <ProgressBar
                value={Math.min(week, weeklyGoal)}
                max={weeklyGoal}
                tone={week >= weeklyGoal ? "success" : "accent"}
              />
              <div className="card-foot-row">
                <span className="muted small">
                  {claimedThisWeek
                    ? "Weekly reward claimed."
                    : week >= weeklyGoal
                      ? "Goal reached — claim +100 XP!"
                      : `${weeklyGoal - week} XP to go this week.`}
                </span>
                {!claimedThisWeek && (
                  <Button
                    size="sm"
                    variant="yellow"
                    icon="award"
                    disabled={week < weeklyGoal}
                    onClick={() => claimWeeklyReward()}
                  >
                    Claim
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </StaggerItem>
      </Stagger>

      <section className="home-section">
        <SectionHeader
          title="Today's quests"
          subtitle="Small daily wins that keep your streak alive"
          icon="listChecks"
        />
        <div className="quest-grid">
          {DAILY_QUESTS.map((quest, i) => {
            const value = questProgress(quest, progress);
            const done =
              progress.daily.date === today &&
              progress.daily.questsDone.includes(quest.id);
            return (
              <motion.div
                key={quest.id}
                className={`quest-card ${done ? "quest-done" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <span className="quest-icon">
                  <Icon name={(quest.icon as IconName) ?? "target"} size={19} />
                </span>
                <div className="quest-body">
                  <div className="quest-top">
                    <strong>{quest.label}</strong>
                    <Pill
                      tone={done ? "success" : "neutral"}
                      icon={done ? "check" : "zap"}
                    >
                      {done ? "Done" : `+${quest.xp} XP`}
                    </Pill>
                  </div>
                  <ProgressBar
                    value={value}
                    max={quest.target}
                    height={6}
                    tone={done ? "success" : "accent"}
                  />
                  <span className="quest-meta">
                    {value} / {quest.target}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="home-two-col">
        <section>
          <SectionHeader
            title="Your modules"
            subtitle="Six modules, 34 chapters, five bosses"
            icon="layers"
            action={
              <Link to="/chapters" className="inline-link">
                All chapters <Icon name="arrowRight" size={15} />
              </Link>
            }
          />
          <div className="module-mini-grid">
            {MODULES.map((mod) => {
              const chapters = getModuleChapters(mod.id);
              const done = chapters.filter((c) =>
                isChapterComplete(
                  normalizeChapterProgress(progress.chapters[c.id]),
                ),
              ).length;
              const pct = Math.round((done / chapters.length) * 100);
              return (
                <Link
                  key={mod.id}
                  to={`/chapters?module=${mod.id}`}
                  className="module-mini-card"
                >
                  <div className="module-mini-top">
                    <span className={`module-dot module-dot-${mod.id}`} />
                    <span className="module-mini-pct">{pct}%</span>
                  </div>
                  <strong>{mod.title}</strong>
                  <span className="muted small">
                    {done}/{chapters.length} chapters
                  </span>
                  <ProgressBar value={done} max={chapters.length} height={5} />
                  {mod.bossId && (
                    <span className="module-mini-boss">
                      <Icon name="sword" size={12} /> Boss checkpoint
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeader
            title="Quick tools"
            subtitle="Keep momentum between chapters"
            icon="rocket"
          />
          <div className="tool-tile-grid">
            <Link to="/boss" className="tool-tile tool-boss">
              <span className="tool-tile-icon">
                <Icon name={(nextBoss.icon as IconName) || "sword"} size={22} />
              </span>
              <strong>{nextBoss.name}</strong>
              <span className="muted small">
                {nextBossUnlocked
                  ? "Unlocked — challenge the boss"
                  : `Complete ${nextBoss.moduleId.replace("-", " ")} chapters first`}
              </span>
              <Pill
                tone={bossesDefeated > 0 ? "yellow" : "outline"}
                icon="trophy"
              >
                {bossesDefeated}/{BOSSES.length} defeated
              </Pill>
            </Link>
            <Link to="/study" className="tool-tile">
              <span className="tool-tile-icon blue">
                <Icon name="brain" size={22} />
              </span>
              <strong>Flashcards &amp; glossary</strong>
              <span className="muted small">Spaced repetition review</span>
              <Pill tone={dueCount > 0 ? "accent" : "success"} icon="repeat">
                {dueCount} due today
              </Pill>
            </Link>
            <Link to="/playground" className="tool-tile">
              <span className="tool-tile-icon yellow">
                <Icon name="terminal" size={22} />
              </span>
              <strong>My Python workspace</strong>
              <span className="muted small">
                Run real Python offline, save snippets
              </span>
              <Pill tone="outline" icon="code">
                Ctrl + Enter to run
              </Pill>
            </Link>
            <Link to="/skilltree" className="tool-tile">
              <span className="tool-tile-icon violet">
                <Icon name="tree" size={22} />
              </span>
              <strong>Skill tree</strong>
              <span className="muted small">
                See every unlock and boss gate
              </span>
              <Pill tone="outline" icon="map">
                {completedChapters}/{CHAPTERS.length} complete
              </Pill>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
