import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Splash } from "./screens/Splash";
import { Home } from "./screens/Home";
import { Chapters } from "./screens/Chapters";
import { ChapterDetail } from "./screens/ChapterDetail";
import { Practice } from "./screens/Practice";
import { Playground } from "./screens/Playground";
import { Boss } from "./screens/Boss";
import { Profile } from "./screens/Profile";
import { Settings } from "./screens/Settings";
import { SkillTreeMapScreen } from "./screens/SkillTreeMapScreen";
import Shell from "./components/Shell";
import { useAppStore } from "./store/appStore";
import { themes } from "./data/themes";

function channelLuminance(hex: string): number {
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(full.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function accentForeground(hex: string): string {
  const lum = channelLuminance(hex);
  const darkContrast = (lum + 0.05) / (0.005 + 0.05);
  const lightContrast = 1.05 / (lum + 0.05);
  return darkContrast >= lightContrast ? "#04130d" : "#ffffff";
}

export default function App() {
  const location = useLocation();
  const activeTheme = useAppStore((s) => s.settings.activeTheme);
  const fontSize = useAppStore((s) => s.settings.fontSize);
  const loadProgress = useAppStore((s) => s.loadProgress);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  useEffect(() => {
    const theme = themes[activeTheme] || themes.default;
    const root = document.documentElement;
    root.style.setProperty("--accent-green", theme.accent);
    root.style.setProperty("--accent-cyan", theme.cyan);
    root.style.setProperty("--bg-primary", theme.bg);
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--accent-2", theme.cyan);
    root.style.setProperty("--on-accent", accentForeground(theme.accent));
  }, [activeTheme]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--reader-size",
      `${fontSize}px`,
    );
  }, [fontSize]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-root">
      <div className="app-backdrop" aria-hidden="true" />
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />
        <Route element={<Shell />}>
          <Route path="/home" element={<Home />} />
          <Route path="/chapters" element={<Chapters />} />
          <Route path="/chapter/:id" element={<ChapterDetail />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/boss" element={<Boss />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/skilltree" element={<SkillTreeMapScreen />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
      </Routes>
    </div>
  );
}
