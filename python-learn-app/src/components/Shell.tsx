import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, useLocation, useNavigate, useOutlet } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import { useUiStore } from "../store/uiStore";
import {
  getCourseProgress,
  getLevelProgress,
  xpForLevel,
} from "../data/chapters";
import { applyThemeVars } from "../data/themes";
import Logo from "./Logo";
import Icon, { type IconName } from "./Icon";
import { AnimatedNumber, Button, Modal, ProgressBar } from "./ui";
import ConfettiBurst from "./ConfettiBurst";
import { playLevelUpSound, vibrate } from "../utils/feedback";
import { registerBackButton } from "../utils/native";

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
  match: (path: string) => boolean;
}

const mainNav: NavItem[] = [
  { to: "/home", label: "Home", icon: "home", match: (p) => p === "/home" },
  {
    to: "/chapters",
    label: "Chapters",
    icon: "book",
    match: (p) => p === "/chapters" || p.startsWith("/chapter/"),
  },
  {
    to: "/playground",
    label: "My Python",
    icon: "code",
    match: (p) => p === "/playground",
  },
  {
    to: "/practice",
    label: "Practice",
    icon: "target",
    match: (p) => p === "/practice",
  },
  {
    to: "/profile",
    label: "Profile",
    icon: "user",
    match: (p) => p === "/profile",
  },
];

const desktopExtra: NavItem[] = [
  {
    to: "/boss",
    label: "Boss Arena",
    icon: "sword",
    match: (p) => p === "/boss" || p.startsWith("/boss/"),
  },
  {
    to: "/skilltree",
    label: "Skill Tree",
    icon: "tree",
    match: (p) => p === "/skilltree",
  },
  {
    to: "/study",
    label: "Study Hub",
    icon: "brain",
    match: (p) => p === "/study",
  },
  {
    to: "/settings",
    label: "Settings",
    icon: "settings",
    match: (p) => p === "/settings",
  },
];

function ToastStack() {
  const notices = useUiStore((s) => s.notices);
  const dismiss = useUiStore((s) => s.dismiss);
  const timers = useRef(new Map<number, number>());

  useEffect(() => {
    for (const n of notices) {
      if (n.levelUp) continue;
      if (timers.current.has(n.id)) continue;
      const timer = window.setTimeout(() => {
        dismiss(n.id);
        timers.current.delete(n.id);
      }, 2800);
      timers.current.set(n.id, timer);
    }
  }, [notices, dismiss]);

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((t) => window.clearTimeout(t));
      map.clear();
    };
  }, []);

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      <AnimatePresence initial={false}>
        {notices
          .filter((n) => !n.levelUp)
          .map((n) => (
            <motion.button
              key={n.id}
              type="button"
              className="xp-toast"
              onClick={() => dismiss(n.id)}
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
            >
              <span className="xp-toast-icon">
                <Icon name={n.amount > 0 ? "zap" : "sparkles"} size={16} />
              </span>
              <span className="xp-toast-label">{n.label}</span>
              {n.amount > 0 && (
                <span className="xp-toast-amount">+{n.amount} XP</span>
              )}
            </motion.button>
          ))}
      </AnimatePresence>
    </div>
  );
}

function LevelUpCelebration() {
  const notices = useUiStore((s) => s.notices);
  const dismiss = useUiStore((s) => s.dismiss);
  const [celebrating, setCelebrating] = useState<{
    level: number;
    id: number;
  } | null>(null);
  const reduce = useReducedMotion();
  const seen = useRef(new Set<number>());

  useEffect(() => {
    const fresh = notices.find((n) => n.levelUp && !seen.current.has(n.id));
    if (!fresh) return;
    seen.current.add(fresh.id);
    setCelebrating({ level: fresh.level, id: fresh.id });
    playLevelUpSound();
    void vibrate([30, 40, 30]);
  }, [notices]);

  const levelInfo = celebrating
    ? getLevelProgress(xpForLevel(celebrating.level))
    : null;

  return (
    <>
      <ConfettiBurst active={celebrating !== null} />
      <Modal
        open={celebrating !== null}
        onClose={() => {
          if (celebrating) dismiss(celebrating.id);
          setCelebrating(null);
        }}
        title="Level up!"
        maxWidth={420}
      >
        {celebrating && levelInfo && (
          <div className="levelup">
            <motion.div
              className="levelup-badge"
              initial={reduce ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 14 }}
            >
              <Icon name="trophy" size={36} />
              <span>{celebrating.level}</span>
            </motion.div>
            <h3>Level {celebrating.level} reached</h3>
            <p>
              You are now a <strong>{levelInfo.title}</strong>. Keep questing —
              every chapter, challenge and boss adds to your XP.
            </p>
            <Button
              variant="yellow"
              icon="rocket"
              onClick={() => {
                dismiss(celebrating.id);
                setCelebrating(null);
              }}
            >
              Keep going
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
}

export default function Shell() {
  const location = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const level = getLevelProgress(progress.totalXP);
  const coursePct = getCourseProgress(progress);
  const currentChapter = progress.currentChapter;

  const pathRef = useRef(location.pathname);
  pathRef.current = location.pathname;

  useEffect(() => {
    applyThemeVars(settings.activeTheme);
    document.documentElement.style.setProperty(
      "--reader-size",
      `${settings.fontSize}px`,
    );
  }, [settings.activeTheme, settings.fontSize]);

  // Native hardware back button: walk history, exit from Home.
  useEffect(() => {
    let remove: (() => void) | undefined;
    let cancelled = false;
    void registerBackButton(navigate, () => pathRef.current).then((fn) => {
      if (cancelled) fn();
      else remove = fn;
    });
    return () => {
      cancelled = true;
      remove?.();
    };
  }, [navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const todo = useMemo(() => {
    const chapter = progress.chapters[currentChapter];
    return !chapter;
  }, [progress.chapters, currentChapter]);

  return (
    <div className="shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <aside className="sidebar" aria-label="Primary navigation">
        <Link to="/home" className="sidebar-brand" aria-label="PyQuest home">
          <Logo size={40} withWordmark />
        </Link>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Quest</span>
          {[...mainNav, ...desktopExtra].map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`sidebar-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="sidebar-active-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon name={item.icon} size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-foot">
          <Link to="/profile" className="sidebar-level-card">
            <div className="sidebar-level-top">
              <span className="level-chip">Lv {level.level}</span>
              <span className="sidebar-level-title">{level.title}</span>
            </div>
            <ProgressBar
              value={level.intoLevel}
              max={level.needed}
              height={6}
            />
            <span className="sidebar-level-meta">
              {level.intoLevel} / {level.needed} XP to Lv {level.level + 1}
            </span>
          </Link>
        </div>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <Link to="/home" className="topbar-brand" aria-label="PyQuest home">
            <Logo size={32} />
            <span className="logo-wordmark">pyquest</span>
          </Link>
          <div className="topbar-right">
            <span
              className="stat-pill stat-streak"
              title={`${progress.streak}-day streak`}
            >
              <Icon name="flame" size={15} />
              <span>{progress.streak}</span>
              <span className="stat-pill-label">day streak</span>
            </span>
            <Link to="/profile" className="stat-pill stat-xp" title="Total XP">
              <Icon name="zap" size={15} />
              <AnimatedNumber value={progress.totalXP} />
              <span className="stat-pill-label">XP</span>
            </Link>
            <Link
              to="/settings"
              className="icon-btn topbar-settings"
              aria-label="Settings"
            >
              <Icon name="settings" size={18} />
            </Link>
          </div>
        </header>

        <main
          id="main-content"
          className="main-content"
          data-todo={todo ? "1" : undefined}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="page"
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>

        <nav className="bottom-nav" aria-label="Mobile navigation">
          {mainNav.map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`bottom-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="bottom-icon">
                  {active && (
                    <motion.span
                      layoutId="bottom-active"
                      className="bottom-active-bg"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <Icon name={item.icon} size={20} />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="course-ribbon" aria-hidden="true">
          <span>Course {coursePct}%</span>
        </div>
      </div>

      <ToastStack />
      <LevelUpCelebration />
    </div>
  );
}
