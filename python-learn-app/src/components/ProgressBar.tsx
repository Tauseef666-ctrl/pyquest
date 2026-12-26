import type { CSSProperties } from "react";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: string;
  thin?: boolean;
  thick?: boolean;
  style?: CSSProperties;
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  color,
  thin,
  thick,
  style,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const pct = (clamped / safeMax) * 100;
  const trackClass = [
    "progress-track",
    thin && "progress-thin",
    thick && "progress-thick",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="progress-group" style={style}>
      {label && (
        <div className="progress-meta">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div
        className={trackClass}
        role="progressbar"
        aria-label={label || "Progress"}
        aria-valuemin={0}
        aria-valuemax={Math.round(safeMax)}
        aria-valuenow={Math.round(clamped)}
      >
        <div
          className="progress-fill"
          style={{
            width: `${pct}%`,
            ...(color ? { background: color } : null),
          }}
        />
      </div>
    </div>
  );
}
