import { useState } from "react";
import { useAppStore } from "../store/appStore";
import { themes } from "../data/themes";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";

interface SettingToggleProps {
  label: string;
  help: string;
  checked: boolean;
  onChange: () => void;
}

function SettingToggle({ label, help, checked, onChange }: SettingToggleProps) {
  return (
    <div className="setting-row">
      <div className="setting-copy">
        <p className="setting-label">{label}</p>
        <p className="setting-help">{help}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className="switch"
        onClick={onChange}
      />
    </div>
  );
}

export function Settings() {
  const {
    settings,
    progress,
    setFreeRoam,
    setFontSize,
    setSoundEnabled,
    setHapticsEnabled,
    setActiveTheme,
    setCodeGolfEnabled,
    resetProgress,
  } = useAppStore();

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const themeKeys = Object.keys(themes);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        subtitle="Tune how PyQuest teaches, reads and feels on your phone."
      />

      <div className="settings-stack">
        <section className="card">
          <h2 className="settings-section-title">
            <Icon name="book" size={14} />
            Learning mode
          </h2>
          <div className="setting-rows">
            <SettingToggle
              label="Free roam"
              help="Open any chapter without finishing the previous one first."
              checked={settings.freeRoam}
              onChange={() => setFreeRoam(!settings.freeRoam)}
            />
          </div>
        </section>

        <section className="card">
          <h2 className="settings-section-title">
            <Icon name="text" size={14} />
            Reading
          </h2>
          <div className="range-row" style={{ marginTop: 0 }}>
            <div className="range-head">
              <label className="setting-label" htmlFor="font-size">
                Lesson text size
              </label>
              <span className="range-value">{settings.fontSize}px</span>
            </div>
            <input
              id="font-size"
              className="range-input"
              type="range"
              min={12}
              max={24}
              step={1}
              value={settings.fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
            <div className="range-scale">
              <span>12px</span>
              <span>24px</span>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="settings-section-title">
            <Icon name="sparkles" size={14} />
            Terminal skin
          </h2>
          <div className="theme-list">
            {themeKeys.map((key) => {
              const theme = themes[key];
              const unlocked = progress.totalXP >= theme.xpRequired;
              const active = settings.activeTheme === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`theme-option${active ? " is-active" : ""}`}
                  onClick={() => unlocked && setActiveTheme(key)}
                  disabled={!unlocked}
                  aria-pressed={active}
                >
                  <span
                    className="theme-swatch"
                    style={{ backgroundColor: theme.accent }}
                  />
                  <span className="theme-meta">
                    <span className="theme-name">{theme.name}</span>
                    <span className="theme-sub">
                      {unlocked
                        ? active
                          ? "Active"
                          : "Tap to apply"
                        : `Unlocks at ${theme.xpRequired} XP`}
                    </span>
                  </span>
                  {!unlocked && <Icon name="lock" size={15} />}
                  {active && (
                    <Icon name="check" size={16} className="icon-check" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2 className="settings-section-title">
            <Icon name="code" size={14} />
            Challenges
          </h2>
          <div className="setting-rows">
            <SettingToggle
              label="Code golf mode"
              help="Show character counts and push you toward the shortest solution."
              checked={settings.codeGolfEnabled}
              onChange={() => setCodeGolfEnabled(!settings.codeGolfEnabled)}
            />
          </div>
        </section>

        <section className="card">
          <h2 className="settings-section-title">
            <Icon name="bolt" size={14} />
            Sound &amp; haptics
          </h2>
          <div className="setting-rows">
            <SettingToggle
              label="Sound effects"
              help="Play a short chime when you complete a challenge."
              checked={settings.soundEnabled}
              onChange={() => setSoundEnabled(!settings.soundEnabled)}
            />
            <SettingToggle
              label="Haptics"
              help="Vibrate on supported Android devices when you run or finish code."
              checked={settings.hapticsEnabled}
              onChange={() => setHapticsEnabled(!settings.hapticsEnabled)}
            />
          </div>
        </section>

        <section className="card danger-card">
          <h2 className="settings-section-title">
            <Icon name="reset" size={14} />
            Danger zone
          </h2>
          {!showResetConfirm ? (
            <button
              type="button"
              className="btn btn-danger btn-block"
              onClick={() => setShowResetConfirm(true)}
            >
              <Icon name="reset" size={15} />
              Reset all progress
            </button>
          ) : (
            <div className="confirm-row">
              <button
                type="button"
                className="btn btn-solid-danger"
                onClick={() => {
                  resetProgress();
                  setShowResetConfirm(false);
                }}
              >
                Yes, reset everything
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowResetConfirm(false)}
              >
                Cancel
              </button>
            </div>
          )}
          <p className="setting-help" style={{ marginTop: 10 }}>
            Clears XP, streaks, badges, chapter progress and boss progress on
            this device. This cannot be undone.
          </p>
        </section>

        <p className="settings-foot">
          PyQuest v1.1.0 · Made for learning Python on Android
        </p>
      </div>
    </div>
  );
}
