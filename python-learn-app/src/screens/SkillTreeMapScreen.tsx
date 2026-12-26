import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import { CHAPTERS, isChapterUnlocked } from "../data/chapters";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import ProgressBar from "../components/ProgressBar";
import SkillTreeMap from "../components/SkillTreeMap";
import type { SkillNodeData } from "../components/SkillTreeMap";

export function SkillTreeMapScreen() {
  const navigate = useNavigate();
  const { progress, settings } = useAppStore();
  const [listView, setListView] = useState(false);

  const nodes: SkillNodeData[] = CHAPTERS.map((ch) => {
    const completed = progress.completedChapters.includes(ch.id);
    const unlocked =
      completed ||
      isChapterUnlocked(
        ch.index,
        progress.completedChapters,
        settings.freeRoam,
      );
    return {
      id: ch.id,
      title: ch.title,
      state: completed ? "completed" : unlocked ? "current" : "locked",
      unlocked,
    };
  });

  const doneCount = progress.completedChapters.length;
  const pct = Math.round((doneCount / CHAPTERS.length) * 100);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Progress map"
        title="Skill Tree"
        subtitle={`${doneCount} of ${CHAPTERS.length} chapters complete. Green is done, cyan is open, grey is locked.`}
        actions={
          <div className="segmented" role="group" aria-label="Skill tree view">
            <button
              type="button"
              aria-pressed={!listView}
              onClick={() => setListView(false)}
            >
              Graph
            </button>
            <button
              type="button"
              aria-pressed={listView}
              onClick={() => setListView(true)}
            >
              List
            </button>
          </div>
        }
      />

      <div className="panel-stack">
        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Course progress</h2>
            <span className="section-note">
              {doneCount}/{CHAPTERS.length} · {pct}%
            </span>
          </div>
          <ProgressBar value={doneCount} max={CHAPTERS.length} thick />
        </section>

        {listView ? (
          <div className="chapter-list">
            {CHAPTERS.map((ch, i) => {
              const node = nodes[i];
              const locked = !node.unlocked;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`card card-interactive chapter-card${
                    node.state === "completed"
                      ? " is-complete"
                      : node.state === "current"
                        ? " is-current"
                        : ""
                  }${locked ? " card-locked" : ""}`}
                  disabled={locked}
                  onClick={() => navigate(`/chapter/${ch.id}`)}
                >
                  <span className="chapter-index">
                    {node.state === "completed" ? (
                      <Icon name="check" size={18} />
                    ) : locked ? (
                      <Icon name="lock" size={15} className="lock-icon" />
                    ) : (
                      ch.index + 1
                    )}
                  </span>
                  <span className="chapter-body">
                    <span className="chapter-title-row">
                      <span className="chapter-title">{ch.title}</span>
                      {ch.isBossCheckpoint && (
                        <span className="tag tag-boss">Boss</span>
                      )}
                    </span>
                    <span className="chapter-meta">
                      {node.state === "completed"
                        ? "Completed"
                        : locked
                          ? "Locked — finish the previous chapter"
                          : "Open — tap to start"}
                    </span>
                  </span>
                  <span className="chapter-side">
                    <span className="xp-chip">+{ch.xpReward} XP</span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <section className="card">
            <SkillTreeMap chapters={nodes} />
            <div className="skill-state-legend">
              <span>
                <span className="skill-dot is-completed" />
                Completed
              </span>
              <span>
                <span className="skill-dot is-current" />
                Open
              </span>
              <span>
                <span className="skill-dot is-locked" />
                Locked
              </span>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
