import type { ChapterProgress } from "../data/chapters";

const PROGRESS_KEY = "python_learn_progress";
const SETTINGS_KEY = "python_learn_settings";

export interface SavedBossLevel {
  unlocked: boolean;
  currentBossLevel: number;
  bossProjectCode: string;
  defeated: boolean;
}

export interface SavedProgress {
  currentChapter: string;
  completedChapters: string[];
  chapterProgress: Record<string, ChapterProgress>;
  totalXP: number;
  streak: number;
  lastActiveDate: string | null;
  badges: string[];
  easterEggUnlocked: boolean;
  lastResults: number[];
  codeGolfRecords: Record<string, number>;
  xpHistory: Record<string, number>;
  bossLevel: SavedBossLevel;
}

export interface SavedSettings {
  freeRoam: boolean;
  fontSize: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  activeTheme: string;
  codeGolfEnabled: boolean;
}

export function getDefaultBossLevel(): SavedBossLevel {
  return {
    unlocked: false,
    currentBossLevel: 1,
    bossProjectCode: "",
    defeated: false,
  };
}

export function getDefaultProgress(): SavedProgress {
  return {
    currentChapter: "welcome-to-terminal",
    completedChapters: [],
    chapterProgress: {},
    totalXP: 0,
    streak: 0,
    lastActiveDate: null,
    badges: [],
    easterEggUnlocked: false,
    lastResults: [],
    codeGolfRecords: {},
    xpHistory: {},
    bossLevel: getDefaultBossLevel(),
  };
}

export function getDefaultSettings(): SavedSettings {
  return {
    freeRoam: false,
    fontSize: 16,
    soundEnabled: true,
    hapticsEnabled: true,
    activeTheme: "default",
    codeGolfEnabled: false,
  };
}

export function getProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return getDefaultProgress();
    return JSON.parse(raw) as SavedProgress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(p: SavedProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch {
    // Storage full or unavailable
  }
}

export function getSettings(): SavedSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return getDefaultSettings();
    return JSON.parse(raw) as SavedSettings;
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(s: SavedSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    // Storage full or unavailable
  }
}

export function clearAll(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(SETTINGS_KEY);
  } catch {
    // Storage unavailable
  }
}
