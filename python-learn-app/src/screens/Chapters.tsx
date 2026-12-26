import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import {
  CHAPTERS,
  getChapterProgressPercent,
  isChapterUnlocked,
} from "../data/chapters";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";

export function Chapters() {
  const navigate = useNavigate();
  const { progress, settings, setCurrentChapter } = useAppStore();
  const [search, setSearch] = useState("");
  const [sequential, setSequential] = useState(!settings.freeRoam);

  const query = search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      CHAPTERS.filter(
        (ch) =>
          ch.title.toLowerCase().includes(query) ||
          ch.id.toLowerCase().includes(query),
      ),
    [query],
  );

  const doneCount = progress.completedChapters.length;

  return (
    <div className="page">
      <PageHeader
        eyebrow="Curriculum"
        title="Chapters"
        subtitle={`${CHAPTERS.length} chapters · ${doneCount} completed. Work through them in order or turn on free roam.`}
      />

      <div className="toolbar">
        <div className="search-field">
          <Icon name="search" size={16} />
          <input
            type="search"
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapters…"
            aria-label="Search chapters"
          />
        </div>
        <div
          className="segmented"
          role="group"
          aria-label="Chapter access mode"
        >
          <button
            type="button"
            aria-pressed={sequential}
            onClick={() => setSequential(true)}
          >
            Sequential
          </button>
          <button
            type="button"
            aria-pressed={!sequential}
            onClick={() => setSequential(false)}
          >
            Free roam
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <p className="empty-title">No chapters match “{search}”</p>
          <p className="empty-text">
            Try a different keyword or clear the search.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSearch("")}
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="chapter-list">
          {filtered.map((ch) => {
            const unlocked = isChapterUnlocked(
              ch.index,
              progress.completedChapters,
              !sequential,
            );
            const completed = progress.completedChapters.includes(ch.id);
            const cp = progress.chapterProgress[ch.id];
            const pct = getChapterProgressPercent(cp);
            const isCurrent = ch.id === progress.currentChapter;

            return (
              <button
                key={ch.id}
                type="button"
                className={`card card-interactive chapter-card${
                  completed ? " is-complete" : isCurrent ? " is-current" : ""
                }${unlocked ? "" : " card-locked"}`}
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  setCurrentChapter(ch.id);
                  navigate(`/chapter/${ch.id}`);
                }}
              >
                <span className="chapter-index">
                  {completed ? (
                    <Icon name="check" size={18} />
                  ) : unlocked ? (
                    ch.index + 1
                  ) : (
                    <Icon name="lock" size={15} className="lock-icon" />
                  )}
                </span>
                <span className="chapter-body">
                  <span className="chapter-title-row">
                    <span className="chapter-title">{ch.title}</span>
                    {ch.isBossCheckpoint && (
                      <span className="tag tag-boss">Boss</span>
                    )}
                    {isCurrent && !completed && (
                      <span className="tag tag-accent">Current</span>
                    )}
                  </span>
                  <span className="chapter-meta">
                    <span>
                      {unlocked
                        ? completed
                          ? "Completed"
                          : pct > 0
                            ? `${pct}% complete`
                            : "Not started"
                        : "Locked — finish the previous chapter"}
                    </span>
                    <span className="hide-sm">
                      {ch.theory.length} lessons · {ch.challenges.length}{" "}
                      challenges
                    </span>
                  </span>
                </span>
                <span className="chapter-side">
                  <span className="xp-chip">+{ch.xpReward} XP</span>
                  {pct > 0 && !completed && (
                    <span className="chapter-meta" style={{ marginTop: 0 }}>
                      {pct}%
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
