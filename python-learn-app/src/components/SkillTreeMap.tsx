import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CHAPTERS,
  MODULES,
  chapterChecklist,
  getModuleChapters,
  isChapterUnlocked,
  normalizeChapterProgress,
} from "../data/chapters";
import { BOSSES, isBossUnlocked } from "../data/bosses";
import { useAppStore } from "../store/appStore";
import Icon from "./Icon";

export default function SkillTreeMap() {
  const reduce = useReducedMotion();
  const progress = useAppStore((s) => s.progress);

  return (
    <div className="skilltree">
      {MODULES.map((mod, mi) => {
        const chapters = getModuleChapters(mod.id);
        const boss = BOSSES.find((b) => b.id === mod.bossId);
        const unlockedCount = chapters.filter((c) =>
          isChapterUnlocked(c.index, progress),
        ).length;
        const ratio = chapters.length ? unlockedCount / chapters.length : 0;
        return (
          <motion.section
            key={mod.id}
            className={`skill-module skill-module-${mod.id}`}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: mi * 0.05, duration: 0.4 }}
          >
            <header className="skill-module-head">
              <span className="skill-module-index">{mi + 1}</span>
              <div>
                <h3>{mod.title}</h3>
                <p>{mod.tagline}</p>
              </div>
              <span className="skill-module-count">
                {
                  chapters.filter((c) => {
                    const cl = chapterChecklist(
                      c,
                      normalizeChapterProgress(progress.chapters[c.id]),
                    );
                    return cl.complete;
                  }).length
                }
                /{chapters.length}
              </span>
            </header>

            <div className="skill-nodes">
              <div className="skill-spine" aria-hidden="true">
                <motion.div
                  className="skill-spine-fill"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${Math.max(6, ratio * 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              {chapters.map((ch, ci) => {
                const cp = normalizeChapterProgress(progress.chapters[ch.id]);
                const cl = chapterChecklist(ch, cp);
                const unlocked = isChapterUnlocked(ch.index, progress);
                const complete = cl.complete;
                return (
                  <motion.div
                    key={ch.id}
                    className="skill-node-row"
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.04 }}
                  >
                    <Link
                      to={unlocked ? `/chapter/${ch.id}` : "#"}
                      onClick={(e) => !unlocked && e.preventDefault()}
                      className={`skill-node ${complete ? "node-done" : unlocked ? "node-open" : "node-locked"}`}
                      aria-disabled={!unlocked}
                      aria-label={`Chapter ${ch.index + 1}: ${ch.title}${complete ? " (complete)" : unlocked ? ` (${cl.percent}% complete)` : " (locked)"}`}
                    >
                      <span className="skill-node-dot">
                        {complete ? (
                          <Icon name="check" size={14} strokeWidth={2.6} />
                        ) : unlocked ? (
                          <span>{ch.index + 1}</span>
                        ) : (
                          <Icon name="lock" size={13} />
                        )}
                      </span>
                      <span className="skill-node-label">
                        <span className="skill-node-title">{ch.title}</span>
                        <span className="skill-node-meta">
                          {complete
                            ? "Completed"
                            : unlocked
                              ? `${cl.percent}% complete`
                              : "Complete previous chapters to unlock"}
                        </span>
                      </span>
                      {complete && (
                        <span className="skill-node-badge">
                          +{ch.xpReward} XP
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              {boss && (
                <motion.div
                  className="skill-node-row skill-boss-row"
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={
                      isBossUnlocked(boss, progress)
                        ? `/boss/${boss.id}`
                        : "/boss"
                    }
                    className={`skill-node skill-boss-node ${
                      progress.bosses[boss.id]?.defeated
                        ? "node-done"
                        : isBossUnlocked(boss, progress)
                          ? "node-open"
                          : "node-locked"
                    }`}
                  >
                    <span className="skill-node-dot">
                      <Icon
                        name={
                          progress.bosses[boss.id]?.defeated
                            ? "trophy"
                            : "sword"
                        }
                        size={14}
                      />
                    </span>
                    <span className="skill-node-label">
                      <span className="skill-node-title">{boss.name}</span>
                      <span className="skill-node-meta">
                        {progress.bosses[boss.id]?.defeated
                          ? "Defeated"
                          : isBossUnlocked(boss, progress)
                            ? "Boss unlocked — enter the arena"
                            : `Complete all ${mod.title} chapters to unlock`}
                      </span>
                    </span>
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.section>
        );
      })}
      <p className="skilltree-foot">
        {CHAPTERS.length} chapters · 6 modules · 5 boss battles · one Python
        quest.
      </p>
    </div>
  );
}
