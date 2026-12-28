import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

const COLORS = [
  "var(--accent)",
  "var(--accent-2)",
  "#4B8BBE",
  "#FFE27A",
  "#a78bfa",
  "#34d399",
];

interface ConfettiBurstProps {
  active: boolean;
}

interface Piece {
  id: number;
  style: CSSProperties;
}

export default function ConfettiBurst({ active }: ConfettiBurstProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }
    const next: Piece[] = Array.from({ length: 44 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 120 + Math.random() * 280;
      const size = 4 + Math.random() * 8;
      const style = {
        "--dx": `${Math.cos(angle) * velocity}px`,
        "--dy": `${Math.sin(angle) * velocity + 300}px`,
        backgroundColor: COLORS[i % COLORS.length],
        width: `${size}px`,
        height: `${size}px`,
      } as CSSProperties;
      return { id: i, style };
    });
    setPieces(next);
    const timer = setTimeout(() => setPieces([]), 1900);
    return () => clearTimeout(timer);
  }, [active]);

  if (pieces.length === 0) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((piece) => (
        <span key={piece.id} className="confetti-piece" style={piece.style} />
      ))}
    </div>
  );
}
