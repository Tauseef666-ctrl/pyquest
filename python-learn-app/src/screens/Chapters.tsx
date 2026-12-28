import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  CHAPTERS,
  MODULES,
  chapterChecklist,
  chapterMeta,
  chapterSearchSnippet,
  getModuleChapters,
  isChapterUnlocked,
  normalizeChapterProgress,
  searchChapters,
} from "../data/chapters";
import type { ModuleId } from "../data/types";
import { BOSSES, isBossUnlocked } from "../data/bosses";
import { useAppStore } from "../store/appStore";
import Icon from "../components/Icon";
import { Pill, ProgressBar } from "../components/ui";

export default function Chapters() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const reduce = useReducedMotion();

  const moduleParam = (params.get("module") as ModuleId | null) ?? "all";
  const activeModule =
    moduleParam === "all" || MODULES.some((m) => m.id === moduleParam)
      ? moduleParam
      : "all";

  const results = useMemo(() => searchChapters(query), [query]);
  const searching = query.trim().length > 0;

  const filtered = useMemo(() => {
    if (searching) return results;
    if (activeModule === "all") return CHAPTERS;
    return getModuleChapters(activeModule as ModuleId);
  }, [searching, results, activeModule]);

  const completedCount = CHAPTERS.filter(
    (c) =>
      chapterChecklist(c, normalizeChapterProgress(progress.chapters[c.id]))
        .complete,
  ).length;

  function setModule(id: string) {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("module");
    else next.set("module", id);
    setParams(next, { replace: true });
  }

  return (
    <div className="chapters-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Curriculum</span>
          <h1>Chapters</h1>
          <p className="muted">
            {CHAPTERS.length} chapters across 6 modules · {completedCount}{" "}
            complete
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone="accent" icon="book">
            {CHAPTERS.length} chapters
          </Pill>
          <Pill tone="yellow" icon="sword">
            {BOSSES.length} bosses
          </Pill>
        </div>
      </header>

      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search chapters, concepts, code…"
          aria-label="Search chapters"
        />
        {query && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <Icon name="x" size={16} />
          </button>
        )}
      </div>

      {!searching && (
        <div className="chip-scroll" role="tablist" aria-label="Modules">
          <button
            type="button"
            role="tab"
            aria-selected={activeModule === "all"}
            className={`chip ${activeModule === "all" ? "chip-active" : ""}`}
            onClick={() => setModule("all")}
          >
            All modules
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={activeModule === m.id}
              className={`chip ${activeModule === m.id ? "chip-active" : ""}`}
              onClick={() => setModule(m.id)}
            >
              {m.title}
            </button>
          ))}
        </div>
      )}

      {searching && (
        <p className="search-summary" role="status">
          {filtered.length === 0
            ? `No chapters match “${query.trim()}”.`
            : `${filtered.length} chapter${filtered.length === 1 ? "" : "s"} match “${query.trim()}”`}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Icon name="search" size={26} />
          </div>
          <h3>No matches found</h3>
          <p>Try a different keyword like “loops”, “classes” or “json”.</p>
        </div>
      ) : searching ? (
        <div className="chapter-grid">
          {filtered.map((ch) => {
            const meta = chapterMeta(ch.id);
            const cp = normalizeChapterProgress(progress.chapters[ch.id]);
            const cl = chapterChecklist(ch, cp);
            const unlocked =
              settings.freeRoam || isChapterUnlocked(ch.index, progress);
            return (
              <motion.div
                key={ch.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link
                  to={unlocked ? `/chapter/${ch.id}` : "#"}
                  onClick={(e) => !unlocked && e.preventDefault()}
                  className={`chapter-card ${cl.complete ? "chapter-done" : ""} ${!unlocked ? "chapter-locked" : ""}`}
                >
                  <div className="chapter-card-top">
                    <span className="chapter-num">
                      {String(ch.index + 1).padStart(2, "0")}
                    </span>
                    <Pill
                      tone={cl.complete ? "success" : "neutral"}
                      icon={cl.complete ? "check" : undefined}
                    >
                      {cl.complete ? "Complete" : `${cl.percent}%`}
                    </Pill>
                  </div>
                  <h3>{ch.title}</h3>
                  <p className="chapter-snippet">
                    {chapterSearchSnippet(ch, query)}
                  </p>
                  <div className="chapter-tags">
                    {meta.topics.slice(0, 3).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ProgressBar
                    value={cl.percent}
                    max={100}
                    height={5}
                    tone={cl.complete ? "success" : "accent"}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="module-sections">
          {MODULES.filter(
            (m) => activeModule === "all" || m.id === activeModule,
          ).map((mod) => {
            const chapters = getModuleChapters(mod.id);
            const boss = BOSSES.find((b) => b.id === mod.bossId);
            const done = chapters.filter(
              (c) =>
                chapterChecklist(
                  c,
                  normalizeChapterProgress(progress.chapters[c.id]),
                ).complete,
            ).length;
            return (
              <section
                key={mod.id}
                className={`module-block module-block-${mod.id}`}
              >
                <header className="module-head">
                  <div className="module-head-text">
                    <span className="eyebrow">
                      Module · {chapters.length} chapters
                    </span>
                    <h2>{mod.title}</h2>
                    <p className="muted">{mod.tagline}</p>
                  </div>
                  <div className="module-head-progress">
                    <span className="module-count">
                      {done}/{chapters.length}
                    </span>
                    <ProgressBar
                      value={done}
                      max={chapters.length}
                      height={6}
                      tone={done === chapters.length ? "success" : "accent"}
                    />
                  </div>
                </header>

                {mod.id === "mastery" && (
                  <p className="module-note">
                    <Icon name="lock" size={14} /> Mastery chapters unlock one
                    by one after all earlier chapters are complete.
                  </p>
                )}

                <div className="chapter-grid">
                  {chapters.map((ch, i) => {
                    const meta = chapterMeta(ch.id);
                    const cp = normalizeChapterProgress(
                      progress.chapters[ch.id],
                    );
                    const cl = chapterChecklist(ch, cp);
                    const unlocked =
                      settings.freeRoam ||
                      isChapterUnlocked(ch.index, progress);
                    const isCurrent = progress.currentChapter === ch.id;
                    return (
                      <motion.div
                        key={ch.id}
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ delay: i * 0.035, duration: 0.3 }}
                      >
                        <Link
                          to={unlocked ? `/chapter/${ch.id}` : "#"}
                          onClick={(e) => !unlocked && e.preventDefault()}
                          className={`chapter-card ${cl.complete ? "chapter-done" : ""} ${
                            !unlocked ? "chapter-locked" : ""
                          } ${isCurrent && !cl.complete ? "chapter-current" : ""}`}
                          aria-disabled={!unlocked}
                        >
                          <div className="chapter-card-top">
                            <span className="chapter-num">
                              {cl.complete ? (
                                <Icon name="check" size={15} />
                              ) : unlocked ? (
                                String(ch.index + 1).padStart(2, "0")
                              ) : (
                                <Icon name="lock" size={13} />
                              )}
                            </span>
                            <Pill
                              tone={
                                cl.complete
                                  ? "success"
                                  : unlocked
                                    ? "outline"
                                    : "neutral"
                              }
                              icon={
                                cl.complete
                                  ? undefined
                                  : unlocked
                                    ? "zap"
                                    : "lock"
                              }
                            >
                              {cl.complete
                                ? "Complete"
                                : unlocked
                                  ? `${ch.xpReward} XP`
                                  : "Locked"}
                            </Pill>
                          </div>
                          <h3>{ch.title}</h3>
                          <p>{meta.summary}</p>
                          <div className="chapter-tags">
                            {meta.topics.slice(0, 3).map((t) => (
                              <span key={t} className="tag">
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="chapter-card-foot">
                            <ProgressBar
                              value={cl.percent}
                              max={100}
                              height={5}
                              tone={cl.complete ? "success" : "accent"}
                            />
                            <span className="chapter-pct">{cl.percent}%</span>
                          </div>
                          {ch.isBossCheckpoint && unlocked && boss && (
                            <span className="chapter-boss-hint">
                              <Icon name="sword" size={12} /> Boss checkpoint
                              unlocked
                            </span>
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}

                  {boss &&
                    (activeModule === "all" || activeModule === mod.id) && (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                      >
                        <Link
                          to={
                            isBossUnlocked(boss, progress)
                              ? `/boss/${boss.id}`
                              : "/boss"
                          }
                          className={`chapter-card boss-card ${
                            progress.bosses[boss.id]?.defeated
                              ? "chapter-done"
                              : isBossUnlocked(boss, progress)
                                ? "boss-ready"
                                : "chapter-locked"
                          }`}
                        >
                          <div className="chapter-card-top">
                            <span className="chapter-num">
                              <Icon
                                name={
                                  progress.bosses[boss.id]?.defeated
                                    ? "trophy"
                                    : "sword"
                                }
                                size={15}
                              />
                            </span>
                            <Pill
                              tone={
                                progress.bosses[boss.id]?.defeated
                                  ? "success"
                                  : isBossUnlocked(boss, progress)
                                    ? "yellow"
                                    : "neutral"
                              }
                              icon="shield"
                            >
                              {progress.bosses[boss.id]?.defeated
                                ? "Defeated"
                                : isBossUnlocked(boss, progress)
                                  ? "Boss unlocked"
                                  : "Locked"}
                            </Pill>
                          </div>
                          <h3>{boss.name}</h3>
                          <p>{boss.epithet}</p>
                          <span className="boss-reward">
                            <Icon name="zap" size={13} /> +{boss.rewardXP} XP ·
                            Badge
                          </span>
                        </Link>
                      </motion.div>
                    )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
