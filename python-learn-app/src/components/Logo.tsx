import { useId } from "react";
import { PY_BLUE_D, PY_YELLOW_D } from "../../scripts/python-mark.mjs";

interface LogoProps {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}

/** Compact brand mark: ink tile + white disc + official Python mark. */
export default function Logo({
  size = 36,
  withWordmark = false,
  className,
}: LogoProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <span
      className={`logo ${className ?? ""}`}
      style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id={`${uid}b`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
            <stop offset="0" stopColor="#5A9FD4" />
            <stop offset="1" stopColor="#2F6E9E" />
          </linearGradient>
          <linearGradient id={`${uid}y`} x1="0.1" y1="0.05" x2="0.9" y2="0.95">
            <stop offset="0" stopColor="#FFE066" />
            <stop offset="1" stopColor="#FFD43B" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="23" fill="#0A0B0E" />
        <rect
          x="1.2"
          y="1.2"
          width="97.6"
          height="97.6"
          rx="22"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.6"
        />
        <circle cx="50" cy="50" r="31" fill="#fff" />
        <svg x="33" y="33" width="34" height="34" viewBox="7 6 118 111">
          <path d={PY_BLUE_D} fill={`url(#${uid}b)`} />
          <path d={PY_YELLOW_D} fill={`url(#${uid}y)`} />
        </svg>
      </svg>
      {withWordmark && <span className="logo-wordmark">pyquest</span>}
    </span>
  );
}

/** Full stacked app icon used on the splash screen. */
export function LogoLockup({ size = 148 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-label="PyQuest"
      role="img"
    >
      <defs>
        <linearGradient id={`${uid}b`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#5A9FD4" />
          <stop offset="1" stopColor="#2F6E9E" />
        </linearGradient>
        <linearGradient id={`${uid}y`} x1="0.1" y1="0.05" x2="0.9" y2="0.95">
          <stop offset="0" stopColor="#FFE066" />
          <stop offset="1" stopColor="#FFD43B" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" rx="45" fill="#0A0B0E" />
      <rect
        x="2.4"
        y="2.4"
        width="195.2"
        height="195.2"
        rx="43"
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="1.2"
      />
      <circle cx="100" cy="78" r="50" fill="#fff" />
      <svg x="66" y="44" width="68" height="68" viewBox="7 6 118 111">
        <path d={PY_BLUE_D} fill={`url(#${uid}b)`} />
        <path d={PY_YELLOW_D} fill={`url(#${uid}y)`} />
      </svg>
      <text
        x="100"
        y="162"
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="-1"
        fill="#fff"
      >
        pyquest
      </text>
    </svg>
  );
}
