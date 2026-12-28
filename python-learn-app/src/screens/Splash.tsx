import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LogoLockup } from "../components/Logo";

export default function Splash() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        navigate("/home", { replace: true });
      },
      reduce ? 350 : 1500,
    );
    return () => window.clearTimeout(timer);
  }, [navigate, reduce]);

  return (
    <div
      className="splash-screen"
      onClick={() => navigate("/home", { replace: true })}
      role="button"
      tabIndex={0}
      aria-label="Continue to PyQuest"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ")
          navigate("/home", { replace: true });
      }}
    >
      <div className="splash-glow" aria-hidden="true" />
      <div className="splash-grid" aria-hidden="true" />
      <div className="splash-inner">
        <motion.div
          className="splash-logo"
          initial={reduce ? false : { opacity: 0, scale: 0.82, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
        >
          <LogoLockup size={144} />
        </motion.div>
        <motion.h1
          className="splash-title"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
        >
          Learn Python by <span>questing</span>.
        </motion.h1>
        <motion.p
          className="splash-tagline"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          34 chapters · real Python in your pocket · fully offline
        </motion.p>

        <motion.div
          className="splash-terminal"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <span className="terminal-prompt">$</span> python -m pyquest
          <span className="terminal-cursor" aria-hidden="true" />
        </motion.div>

        <div className="splash-progress" aria-hidden="true">
          <motion.span
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: reduce ? 0.3 : 1.35, ease: "easeInOut" }}
          />
        </div>
        <span className="splash-skip">Tap anywhere to continue</span>
      </div>
      <span className="splash-version">v2.0.0</span>
    </div>
  );
}
