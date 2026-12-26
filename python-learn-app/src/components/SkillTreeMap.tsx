import { Link } from "react-router-dom";
import Icon from "./Icon";

export type SkillState = "locked" | "current" | "completed";

export interface SkillNodeData {
  id: string;
  title: string;
  state: SkillState;
  unlocked: boolean;
}

interface SkillTreeMapProps {
  chapters: SkillNodeData[];
}

export default function SkillTreeMap({ chapters }: SkillTreeMapProps) {
  const levels: SkillNodeData[][] = [];
  for (let i = 0; i < chapters.length; i += 3) {
    levels.push(chapters.slice(i, i + 3));
  }

  return (
    <div className="skill-tree">
      {levels.map((level, li) => (
        <div className="skill-level" key={li}>
          {level.map((chapter) => {
            const content = (
              <>
                <span className="skill-node-mark">
                  <Icon
                    name={
                      chapter.state === "completed"
                        ? "check"
                        : chapter.state === "locked"
                          ? "lock"
                          : "play"
                    }
                    size={chapter.state === "locked" ? 15 : 17}
                  />
                </span>
                <span className="skill-node-title">{chapter.title}</span>
                <span className="sr-only"> ({chapter.state})</span>
              </>
            );
            return chapter.unlocked ? (
              <Link
                key={chapter.id}
                to={`/chapter/${chapter.id}`}
                className={`skill-node is-${chapter.state}`}
              >
                {content}
              </Link>
            ) : (
              <div
                key={chapter.id}
                className={`skill-node is-${chapter.state}`}
                aria-disabled="true"
              >
                {content}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
