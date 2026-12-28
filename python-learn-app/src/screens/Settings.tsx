import { useRef, useState } from "react";
import { THEMES, applyThemeVars } from "../data/themes";
import type { AppState } from "../data/types";
import { useAppStore } from "../store/appStore";
import { parseBackup, serializeBackup } from "../utils/backup";
import { getDateKey } from "../utils/date";
import { syncStudyReminder } from "../utils/native";
import { useRuntimeStatus } from "../utils/pyodide";
import Icon from "../components/Icon";
import { Button, Card, Modal, Pill, SectionHeader } from "../components/ui";

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="setting-row setting-toggle">
      <span className="setting-text">
        <strong>{label}</strong>
        {description && <span className="muted small">{description}</span>}
      </span>
      <input
        type="checkbox"
        className="switch-input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={label}
      />
      <span
        className={`switch ${checked ? "switch-on" : ""}`}
        aria-hidden="true"
      >
        <span className="switch-knob" />
      </span>
    </label>
  );
}

export default function Settings() {
  const settings = useAppStore((s) => s.settings);
  const progress = useAppStore((s) => s.progress);
  const snippets = useAppStore((s) => s.snippets);
  const history = useAppStore((s) => s.history);
  const activeSnippetId = useAppStore((s) => s.activeSnippetId);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const importState = useAppStore((s) => s.importState);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const status = useRuntimeStatus((s) => s.status);

  const fileRef = useRef<HTMLInputElement>(null);
  const [reminderMsg, setReminderMsg] = useState<string | null>(null);
  const [backupMsg, setBackupMsg] = useState<{
    tone: "success" | "danger";
    text: string;
  } | null>(null);
  const [pasteText, setPasteText] = useState("");
  const [pendingRestore, setPendingRestore] = useState<AppState | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  function buildState(): AppState {
    return {
      version: 2,
      progress,
      settings,
      snippets,
      activeSnippetId,
      history,
    };
  }

  function exportBackup() {
    const json = serializeBackup(buildState());
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pyquest-backup-${getDateKey()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setBackupMsg({
      tone: "success",
      text: `Backup downloaded — ${snippets.length} snippets and all progress included.`,
    });
  }

  function tryRestore(text: string) {
    const result = parseBackup(text);
    if (!result.ok) {
      setBackupMsg({ tone: "danger", text: result.error });
      return;
    }
    setPendingRestore(result.state);
    setBackupMsg(null);
  }

  function onFilePicked(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => tryRestore(String(reader.result ?? ""));
    reader.onerror = () =>
      setBackupMsg({ tone: "danger", text: "Could not read that file." });
    reader.readAsText(file);
  }

  async function updateReminder(enabled: boolean, time: string) {
    updateSettings({ reminderEnabled: enabled, reminderTime: time });
    const res = await syncStudyReminder(enabled, time);
    setReminderMsg(res.message);
  }

  function chooseTheme(id: string, required: number) {
    if (progress.totalXP < required) return;
    updateSettings({ activeTheme: id });
    applyThemeVars(id);
  }

  const pendingSummary = pendingRestore
    ? {
        xp: pendingRestore.progress.totalXP,
        chapters: pendingRestore.progress.completedChapters.length,
        snippets: pendingRestore.snippets.length,
        bosses: Object.values(pendingRestore.progress.bosses).filter(
          (b) => b?.defeated,
        ).length,
      }
    : null;

  return (
    <div className="settings-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Preferences</span>
          <h1>Settings</h1>
          <p className="muted">
            Personalise PyQuest, manage daily reminders and keep your progress
            safe with backups.
          </p>
        </div>
      </header>

      <div className="settings-grid">
        <Card className="settings-card">
          <SectionHeader title="Profile" icon="user" />
          <label className="setting-field">
            <span className="setting-label">Display name</span>
            <input
              className="text-input"
              value={settings.profileName}
              onChange={(e) => updateSettings({ profileName: e.target.value })}
              placeholder="Learner"
              maxLength={40}
              aria-label="Display name"
            />
            <span className="muted small">
              Used on certificates and the home greeting.
            </span>
          </label>
          <Toggle
            label="Free roam"
            description="Unlock every chapter without completing earlier ones."
            checked={settings.freeRoam}
            onChange={(v) => updateSettings({ freeRoam: v })}
          />
        </Card>

        <Card className="settings-card">
          <SectionHeader
            title="Reading & feedback"
            icon="book"
            subtitle="Font size, sound effects and haptics"
          />
          <label className="setting-field">
            <span className="setting-label">
              Reading font size · <strong>{settings.fontSize}px</strong>
            </span>
            <input
              type="range"
              min={14}
              max={20}
              step={1}
              value={settings.fontSize}
              onChange={(e) =>
                updateSettings({ fontSize: Number(e.target.value) })
              }
              className="range-input"
              aria-label="Reading font size"
            />
          </label>
          <Toggle
            label="Sound effects"
            description="Chimes on correct answers, quiz results and level ups."
            checked={settings.soundEnabled}
            onChange={(v) => updateSettings({ soundEnabled: v })}
          />
          <Toggle
            label="Haptic feedback"
            description="Vibrate on answers and completions on supported devices."
            checked={settings.hapticsEnabled}
            onChange={(v) => updateSettings({ hapticsEnabled: v })}
          />
        </Card>

        <Card className="settings-card">
          <SectionHeader
            title="Weekly goal"
            icon="target"
            subtitle="XP target for the weekly bonus"
          />
          <label className="setting-field">
            <span className="setting-label">
              Goal · <strong>{settings.weeklyGoalXP} XP / week</strong>
            </span>
            <div className="goal-presets">
              {[150, 300, 500, 800, 1200].map((xp) => (
                <button
                  key={xp}
                  type="button"
                  className={`chip ${settings.weeklyGoalXP === xp ? "chip-active" : ""}`}
                  onClick={() => updateSettings({ weeklyGoalXP: xp })}
                >
                  {xp} XP
                </button>
              ))}
            </div>
            <span className="muted small">
              Reach the goal in a week to claim +100 XP from the Home screen.
            </span>
          </label>
        </Card>

        <Card className="settings-card">
          <SectionHeader
            title="Daily study reminder"
            icon="bell"
            subtitle="Local notification, no account or network needed"
          />
          <Toggle
            label="Remind me daily"
            description="Uses Android local notifications at your chosen time."
            checked={settings.reminderEnabled}
            onChange={(v) => void updateReminder(v, settings.reminderTime)}
          />
          <label className="setting-field">
            <span className="setting-label">Reminder time</span>
            <input
              type="time"
              className="text-input time-input"
              value={settings.reminderTime}
              onChange={(e) => {
                const time = e.target.value || "19:00";
                if (settings.reminderEnabled) void updateReminder(true, time);
                else updateSettings({ reminderTime: time });
              }}
              aria-label="Reminder time"
            />
          </label>
          {reminderMsg && (
            <p className="setting-note" role="status">
              <Icon name="info" size={14} /> {reminderMsg}
            </p>
          )}
        </Card>

        <Card className="settings-card settings-themes">
          <SectionHeader
            title="Theme"
            icon="sparkles"
            subtitle="Unlock new colour skins as you earn XP"
          />
          <div className="theme-grid" role="radiogroup" aria-label="Theme">
            {THEMES.map((theme) => {
              const locked = progress.totalXP < theme.xpRequired;
              const active = settings.activeTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-disabled={locked}
                  className={`theme-card ${active ? "theme-active" : ""} ${
                    locked ? "theme-locked" : ""
                  }`}
                  onClick={() => chooseTheme(theme.id, theme.xpRequired)}
                >
                  <span
                    className="theme-swatch"
                    style={{
                      background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.surface} 55%, ${theme.accent} 100%)`,
                    }}
                  >
                    <i style={{ background: theme.accent2 }} />
                  </span>
                  <span className="theme-text">
                    <strong>{theme.name}</strong>
                    <span className="muted small">{theme.blurb}</span>
                    {locked ? (
                      <Pill tone="neutral" icon="lock">
                        {theme.xpRequired.toLocaleString()} XP
                      </Pill>
                    ) : active ? (
                      <Pill tone="success" icon="check">
                        Active
                      </Pill>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="settings-card">
          <SectionHeader
            title="Backup & restore"
            icon="database"
            subtitle="Everything lives on this device — export a JSON backup"
          />
          <div className="settings-actions-row">
            <Button icon="download" onClick={exportBackup}>
              Export backup
            </Button>
            <Button
              variant="secondary"
              icon="upload"
              onClick={() => fileRef.current?.click()}
            >
              Restore from file
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                onFilePicked(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>

          <details className="paste-restore">
            <summary>Or paste backup JSON</summary>
            <textarea
              className="text-area code-area"
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              rows={4}
              placeholder='{"app":"pyquest","version":2,...}'
              aria-label="Backup JSON"
            />
            <Button
              size="sm"
              variant="secondary"
              disabled={!pasteText.trim()}
              onClick={() => tryRestore(pasteText)}
            >
              Validate &amp; restore
            </Button>
          </details>

          {backupMsg && (
            <p
              className={`setting-note ${backupMsg.tone === "danger" ? "note-danger" : "note-success"}`}
              role="status"
            >
              <Icon
                name={backupMsg.tone === "danger" ? "alert" : "check"}
                size={14}
              />{" "}
              {backupMsg.text}
            </p>
          )}

          <div className="danger-zone">
            <div>
              <strong>Reset progress</strong>
              <p className="muted small">
                Clears XP, chapters, bosses, badge and study data. Your saved
                snippets in My Python are kept.
              </p>
            </div>
            <Button
              variant="danger"
              icon="trash"
              onClick={() => setConfirmReset(true)}
            >
              Reset
            </Button>
          </div>
        </Card>

        <Card className="settings-card">
          <SectionHeader title="About PyQuest" icon="info" />
          <dl className="about-list">
            <div>
              <dt>App version</dt>
              <dd>2.0.0</dd>
            </div>
            <div>
              <dt>Python runtime</dt>
              <dd>Pyodide 0.26.2 · Python 3.12 · SQLite bundled</dd>
            </div>
            <div>
              <dt>Runtime status</dt>
              <dd>
                <Pill
                  tone={
                    status === "ready"
                      ? "success"
                      : status === "error"
                        ? "danger"
                        : "neutral"
                  }
                  icon={status === "ready" ? "check" : "terminal"}
                >
                  {status === "ready"
                    ? "Ready offline"
                    : status === "loading"
                      ? "Loading…"
                      : status === "error"
                        ? "Failed to load"
                        : "Loads on first run"}
                </Pill>
              </dd>
            </div>
            <div>
              <dt>Storage</dt>
              <dd>On-device only · no account, tracking or ads</dd>
            </div>
          </dl>
        </Card>
      </div>

      <Modal
        open={pendingRestore !== null}
        onClose={() => setPendingRestore(null)}
        title="Restore backup?"
        maxWidth={440}
      >
        {pendingSummary && (
          <div className="restore-confirm">
            <p className="muted">
              This replaces all progress and snippets on this device with the
              backup contents.
            </p>
            <ul className="restore-summary">
              <li>
                <strong>{pendingSummary.xp.toLocaleString()}</strong> XP
              </li>
              <li>
                <strong>{pendingSummary.chapters}</strong> chapters completed
              </li>
              <li>
                <strong>{pendingSummary.bosses}</strong> bosses defeated
              </li>
              <li>
                <strong>{pendingSummary.snippets}</strong> saved snippets
              </li>
            </ul>
            <div className="modal-actions">
              <Button
                variant="secondary"
                onClick={() => setPendingRestore(null)}
              >
                Cancel
              </Button>
              <Button
                icon="upload"
                onClick={() => {
                  if (pendingRestore) importState(pendingRestore);
                  setPendingRestore(null);
                  setPasteText("");
                  setBackupMsg({
                    tone: "success",
                    text: "Backup restored — welcome back!",
                  });
                }}
              >
                Restore backup
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset all progress?"
        maxWidth={440}
      >
        <div className="restore-confirm">
          <p className="muted">
            This clears XP, chapters, bosses, badges, notes, bookmarks and
            flashcards. It cannot be undone unless you exported a backup first.
          </p>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Keep my progress
            </Button>
            <Button
              variant="danger"
              icon="trash"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
                setBackupMsg({
                  tone: "success",
                  text: "Progress reset. Fresh start!",
                });
              }}
            >
              Reset everything
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
