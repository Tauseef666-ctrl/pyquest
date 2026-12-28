import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { BOSSES, isBossUnlocked } from "../data/bosses";
import { CHAPTERS } from "../data/chapters";
import { useAppStore } from "../store/appStore";
import Icon, { type IconName } from "../components/Icon";
import { Card, Pill, ProgressBar } from "../components/ui";

export default function Boss() {
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const reduce = useReducedMotion();

  const defeated = BOSSES.filter((b) => progress.bosses[b.id]?.defeated).length;

  return (
    <div className="boss-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Boss arena</span>
          <h1>Guardians of Python</h1>
          <p className="muted">
            Five bosses stand between you and mastery. Clear each chapter block
            to unlock its boss, then win every stage to claim XP and a badge.
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone="yellow" icon="trophy">
            {defeated}/{BOSSES.length} defeated
          </Pill>
          <Pill tone="neutral" icon="shield">
            {BOSSES.length * 4} stages
          </Pill>
        </div>
      </header>

      <div className="boss-arena-grid">
        {BOSSES.map((boss, i) => {
          const bp = progress.bosses[boss.id];
          const unlocked = settings.freeRoam || isBossUnlocked(boss, progress);
          const isDefeated = Boolean(bp?.defeated);
          const stagesDone = boss.stages.filter((st) =>
            bp?.stagesDone.includes(st.id),
          ).length;
          const requiredTitles = boss.requiresChapters
            .map((id) => CHAPTERS.find((c) => c.id === id)?.title ?? id)
            .slice(0, 2);
          return (
            <motion.div
              key={boss.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.32 }}
            >
              <Card
                className={`boss-arena-card ${isDefeated ? "boss-defeated" : ""} ${
                  unlocked ? "boss-unlocked" : "boss-locked"
                }`}
              >
                <div className="boss-arena-top">
                  <span className={`boss-emblem boss-emblem-${boss.order}`}>
                    <Icon name={boss.icon as IconName} size={26} />
                  </span>
                  <div className="boss-arena-tags">
                    <Pill tone="neutral">Boss {boss.order}</Pill>
                    <Pill
                      tone={
                        isDefeated ? "success" : unlocked ? "yellow" : "outline"
                      }
                      icon={isDefeated ? "trophy" : unlocked ? "sword" : "lock"}
                    >
                      {isDefeated
                        ? "Defeated"
                        : unlocked
                          ? "Ready to battle"
                          : "Locked"}
                    </Pill>
                  </div>
                </div>

                <div>
                  <h2>{boss.name}</h2>
                  <span className="boss-epithet">{boss.epithet}</span>
                </div>
                <p className="muted small">{boss.brief}</p>
                <p className="boss-lore">{boss.lore}</p>

                <div className="boss-arena-progress">
                  <ProgressBar
                    value={stagesDone}
                    max={boss.stages.length}
                    tone={isDefeated ? "success" : "yellow"}
                    label={`Stages ${stagesDone}/${boss.stages.length}`}
                  />
                </div>

                <div className="boss-arena-rewards">
                  <span>
                    <Icon name="zap" size={13} /> +{boss.rewardXP} XP
                  </span>
                  <span>
                    <Icon name="medal" size={13} /> {boss.name} Slayer badge
                  </span>
                  {bp && bp.attempts > 0 && (
                    <span>
                      <Icon name="repeat" size={13} /> {bp.attempts} attempt
                      {bp.attempts === 1 ? "" : "s"}
                    </span>
                  )}
                </div>

                {!unlocked && (
                  <p className="boss-requirement">
                    <Icon name="lock" size={13} /> Complete all chapters in{" "}
                    {requiredTitles.join(" … ")} to unlock.
                  </p>
                )}

                <div className="boss-arena-actions">
                  {unlocked ? (
                    <Link
                      to={`/boss/${boss.id}`}
                      className="btn btn-primary btn-md"
                    >
                      <Icon name="sword" size={17} />
                      <span>
                        {isDefeated
                          ? "Replay battle"
                          : stagesDone > 0
                            ? "Continue battle"
                            : "Challenge boss"}
                      </span>
                    </Link>
                  ) : (
                    <Link to="/chapters" className="btn btn-secondary btn-md">
                      <Icon name="book" size={17} />
                      <span>Study chapters</span>
                    </Link>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
