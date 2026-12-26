import { Link, Outlet, useLocation } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import { getLevelProgress } from "../data/chapters";
import { NAV_ITEMS, isNavActive } from "./nav";
import Icon from "./Icon";
import ProgressBar from "./ProgressBar";
import BottomNav from "./BottomNav";

export default function Shell() {
  const { pathname } = useLocation();
  const totalXP = useAppStore((s) => s.progress.totalXP);
  const level = getLevelProgress(totalXP);
  const settingsActive = isNavActive(pathname, "/settings");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="app-shell">
        <aside className="sidebar">
          <Link to="/home" className="brand" aria-label="PyQuest home">
            <span className="brand-mark">
              <Icon name="code" size={20} strokeWidth={2.4} />
            </span>
            <span className="brand-text">
              <span className="brand-name">PyQuest</span>
              <span className="brand-tag">Python lab</span>
            </span>
          </Link>

          <div>
            <p className="side-label">Learn</p>
            <nav className="side-nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(pathname, item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`nav-link${active ? " active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="sidebar-footer">
            <div className="side-level">
              <div className="side-level-row">
                <span>Level {level.level}</span>
                <span>
                  {level.current}/{level.required} XP
                </span>
              </div>
              <ProgressBar value={level.current} max={level.required} thin />
            </div>
            <Link
              to="/settings"
              className={`nav-link${settingsActive ? " active" : ""}`}
              aria-current={settingsActive ? "page" : undefined}
            >
              <Icon name="settings" size={18} />
              Settings
            </Link>
          </div>
        </aside>

        <div className="main-col">
          <header className="topbar">
            <Link to="/home" className="brand" aria-label="PyQuest home">
              <span className="brand-mark">
                <Icon name="code" size={17} strokeWidth={2.4} />
              </span>
              <span className="brand-name">PyQuest</span>
            </Link>
            <div className="topbar-actions">
              <span className="level-chip">
                <Icon name="bolt" size={13} />
                Lv <strong>{level.level}</strong>
              </span>
              <Link
                to="/settings"
                className={`icon-btn${settingsActive ? " active" : ""}`}
                aria-label="Settings"
                aria-current={settingsActive ? "page" : undefined}
              >
                <Icon name="settings" size={20} />
              </Link>
            </div>
          </header>

          <main id="main" className="app-main" tabIndex={-1}>
            <Outlet />
          </main>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
