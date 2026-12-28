import { Link } from "react-router-dom";
import SkillTreeMap from "../components/SkillTreeMap";
import Icon from "../components/Icon";
import { Pill } from "../components/ui";
import { useAppStore } from "../store/appStore";
import {
  CHAPTERS,
  isChapterComplete,
  normalizeChapterProgress,
} from "../data/chapters";

export default function SkillTreeMapScreen() {
  const progress = useAppStore((s) => s.progress);
  const done = CHAPTERS.filter((c) =>
    isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
  ).length;

  return (
    <div className="skilltree-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Progression</span>
          <h1>Skill Tree</h1>
          <p className="muted">
            Every chapter node, boss gate and module boundary in one map.
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone="success" icon="check">
            {done}/{CHAPTERS.length} complete
          </Pill>
        </div>
      </header>

      <div className="skill-legend">
        <span>
          <i className="legend-dot node-done" /> Complete
        </span>
        <span>
          <i className="legend-dot node-open" /> Available
        </span>
        <span>
          <i className="legend-dot node-locked" /> Locked
        </span>
        <span>
          <i className="legend-dot legend-boss" /> Boss gate
        </span>
      </div>

      <SkillTreeMap />

      <div className="skilltree-cta">
        <Link to="/boss" className="inline-link">
          Enter the Boss Arena <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    </div>
  );
}
