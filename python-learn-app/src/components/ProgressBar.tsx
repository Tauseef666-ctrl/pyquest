import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';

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
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);
  const height = thick ? '16px' : thin ? '4px' : '10px';

  return (
    <div className="w-full" style={style}>
      {label && (
        <div className="flex justify-between text-xs text-white/60 mb-1 font-mono">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div
        className="w-full rounded-full bg-white/5 overflow-hidden"
        style={{ height }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
          style={{
            background:
              color ||
              'linear-gradient(90deg, #00ff9c, #39d6ff)',
            boxShadow: `0 0 12px ${color || '#00ff9c'}88`,
          }}
        />
      </div>
    </div>
  );
}
