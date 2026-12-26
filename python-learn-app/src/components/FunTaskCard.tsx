import CodeEditor from "./CodeEditor";
import Icon from "./Icon";

interface FunTask {
  title: string;
  description: string;
  instructions: string[];
  starterCode: string;
  expectedBehavior: string;
  hint: string;
}

interface FunTaskCardProps {
  funTask: FunTask;
  onStart?: () => void;
  completed?: boolean;
}

export default function FunTaskCard({
  funTask,
  onStart,
  completed = false,
}: FunTaskCardProps) {
  return (
    <section className="card lesson-card">
      <div className="section-head">
        <h2 className="lesson-title">{funTask.title}</h2>
        {completed && (
          <span className="tag tag-accent">
            <Icon name="check" size={12} />
            Completed
          </span>
        )}
      </div>
      <p className="example-desc">{funTask.description}</p>

      <div className="fun-list">
        {funTask.instructions.map((instruction, i) => (
          <div key={i} className="fun-step">
            <span className="fun-step-num">{i + 1}</span>
            <span>{instruction}</span>
          </div>
        ))}
      </div>

      <div className="example-code">
        <CodeEditor
          code={funTask.starterCode}
          readOnly
          minHeight="120px"
          ariaLabel={`${funTask.title} starter code`}
        />
      </div>

      <div className="spec-box">
        <p className="spec-label">Expected behavior</p>
        <p>{funTask.expectedBehavior}</p>
      </div>

      <div className="spec-box is-hint">
        <p className="spec-label">Hint</p>
        <p>{funTask.hint}</p>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={onStart}
        disabled={completed || !onStart}
      >
        <Icon name={completed ? "check" : "sparkles"} size={16} />
        {completed ? "Fun Task Completed" : "Complete Fun Task"}
      </button>
    </section>
  );
}
