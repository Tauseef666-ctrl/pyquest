import { useState, useEffect } from "react";

interface TerminalTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export default function TerminalText({
  text,
  speed = 30,
  onComplete,
}: TerminalTextProps) {
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [displayed, setDisplayed] = useState(reduceMotion ? text : "");

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(text);
      onComplete?.();
      return;
    }
    setDisplayed("");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, reduceMotion]);

  return (
    <span>
      {displayed}
      <span className="terminal-cursor" aria-hidden="true" />
    </span>
  );
}
