import { Suspense, lazy, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell";
import ErrorBoundary from "./components/ErrorBoundary";
import { LogoLockup } from "./components/Logo";
import { useAppStore } from "./store/appStore";
import { applyThemeVars } from "./data/themes";

const Splash = lazy(() => import("./screens/Splash"));
const Home = lazy(() => import("./screens/Home"));
const Chapters = lazy(() => import("./screens/Chapters"));
const ChapterDetail = lazy(() => import("./screens/ChapterDetail"));
const Playground = lazy(() => import("./screens/Playground"));
const Practice = lazy(() => import("./screens/Practice"));
const Boss = lazy(() => import("./screens/Boss"));
const BossBattle = lazy(() => import("./screens/BossBattle"));
const Study = lazy(() => import("./screens/Study"));
const Profile = lazy(() => import("./screens/Profile"));
const Settings = lazy(() => import("./screens/Settings"));
const SkillTreeMapScreen = lazy(() => import("./screens/SkillTreeMapScreen"));

function Loader() {
  return (
    <div className="app-loader" role="status" aria-label="Loading PyQuest">
      <div className="loader-logo">
        <LogoLockup size={84} />
      </div>
      <div className="loader-bar">
        <span />
      </div>
      <span className="loader-text">Booting the terminal…</span>
    </div>
  );
}

export default function App() {
  const theme = useAppStore((s) => s.settings.activeTheme);
  useEffect(() => {
    applyThemeVars(theme);
  }, [theme]);

  return (
    <ErrorBoundary>
      <div className="app-root">
        <div className="app-backdrop" aria-hidden="true" />
        <Suspense fallback={<Loader />}>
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
              <Route path="/boss/:id" element={<BossBattle />} />
              <Route path="/study" element={<Study />} />
              <Route path="/skilltree" element={<SkillTreeMapScreen />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}
