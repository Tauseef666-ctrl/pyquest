import { motion, useReducedMotion } from "framer-motion";
import { formatShortDate, formatWeekday, lastNDays } from "../utils/date";

export function XPBarChart({
  xpHistory,
  days = 7,
}: {
  xpHistory: Record<string, number>;
  days?: number;
}) {
  const reduce = useReducedMotion();
  const keys = lastNDays(days);
  const values = keys.map((k) => xpHistory[k] ?? 0);
  const max = Math.max(10, ...values);
  const today = keys[keys.length - 1];

  return (
    <div
      className="bar-chart"
      role="img"
      aria-label={`XP earned over the last ${days} days`}
    >
      {keys.map((key, i) => {
        const value = values[i];
        const pct = Math.max(
          value > 0 ? 6 : 2,
          Math.round((value / max) * 100),
        );
        return (
          <div className="bar-col" key={key}>
            <div className="bar-value">{value > 0 ? value : ""}</div>
            <div className="bar-track">
              <motion.div
                className={`bar-fill ${key === today ? "bar-today" : ""}`}
                initial={reduce ? { height: `${pct}%` } : { height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{
                  delay: 0.05 * i,
                  type: "spring",
                  stiffness: 120,
                  damping: 18,
                }}
                title={`${key}: ${value} XP`}
              />
            </div>
            <span className="bar-label">{formatWeekday(key)}</span>
          </div>
        );
      })}
    </div>
  );
}

export function ActivityCalendar({
  xpHistory,
}: {
  xpHistory: Record<string, number>;
}) {
  const keys = lastNDays(28);
  const max = Math.max(10, ...Object.values(xpHistory));
  const today = keys[keys.length - 1];
  const activeDays = keys.filter((k) => (xpHistory[k] ?? 0) > 0).length;

  function level(xp: number): string {
    if (xp <= 0) return "cal-0";
    const ratio = xp / max;
    if (ratio > 0.66) return "cal-4";
    if (ratio > 0.33) return "cal-3";
    if (ratio > 0.12) return "cal-2";
    return "cal-1";
  }

  return (
    <div className="activity">
      <div
        className="activity-grid"
        role="img"
        aria-label={`${activeDays} active days in the last 28 days`}
      >
        {keys.map((key, i) => {
          const xp = xpHistory[key] ?? 0;
          return (
            <motion.div
              key={key}
              className={`cal-cell ${level(xp)} ${key === today ? "cal-today" : ""}`}
              title={`${formatShortDate(key)}: ${xp} XP`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.012, duration: 0.25 }}
            />
          );
        })}
      </div>
      <div className="activity-legend">
        <span>{activeDays} / 28 active days</span>
        <span className="activity-scale" aria-hidden="true">
          Less
          <i className="cal-cell cal-0" />
          <i className="cal-cell cal-1" />
          <i className="cal-cell cal-2" />
          <i className="cal-cell cal-3" />
          <i className="cal-cell cal-4" />
          More
        </span>
      </div>
    </div>
  );
}
