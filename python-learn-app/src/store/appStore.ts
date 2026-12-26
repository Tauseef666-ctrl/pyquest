import { create } from "zustand";
import { getChapterById, getLevelFromXP } from "../data/chapters";
import type { ChapterProgress } from "../data/chapters";
import { themes } from "../data/themes";
import {
  getProgress,
  saveProgress,
  getSettings,
  saveSettings,
  clearAll,
  getDefaultBossLevel,
} from "../utils/db";
import type { SavedProgress, SavedSettings } from "../utils/db";

interface ProgressState {
  currentChapter: string;
  completedChapters: string[];
  chapterProgress: Record<string, ChapterProgress>;
  totalXP: number;
  level: number;
  streak: number;
  lastActiveDate: string | null;
  badges: string[];
  easterEggUnlocked: boolean;
  lastResults: number[];
  codeGolfRecords: Record<string, number>;
  xpHistory: Record<string, number>;
}

interface SettingsState {
  freeRoam: boolean;
  fontSize: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  activeTheme: string;
  codeGolfEnabled: boolean;
}

interface BossLevelState {
  unlocked: boolean;
  currentBossLevel: number;
  bossProjectCode: string;
  defeated: boolean;
}

interface AppState {
  progress: ProgressState;
  settings: SettingsState;
  bossLevel: BossLevelState;

  setCurrentChapter: (id: string) => void;
  completeTheory: (chapterId: string) => void;
  completeChallenge: (chapterId: string, challengeId: string) => void;
  setQuizScore: (chapterId: string, score: number) => void;
  completeFunTask: (chapterId: string) => void;
  markChapterComplete: (chapterId: string) => void;
  addXP: (amount: number) => void;
  updateStreak: () => void;
  setFreeRoam: (enabled: boolean) => void;
  setFontSize: (size: number) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setActiveTheme: (theme: string) => void;
  setCodeGolfEnabled: (enabled: boolean) => void;
  unlockBossLevel: () => void;
  setBossLevel: (level: number) => void;
  appendBossCode: (code: string) => void;
  completeBossLevel: () => void;
  addBadge: (badge: string) => void;
  resetProgress: () => void;
  loadProgress: () => void;
  setEasterEggUnlocked: () => void;
  recordChallengeResult: (success: 0 | 1) => void;
  recordCodeGolfScore: (challengeId: string, length: number) => void;
}

function defaultProgress(): ProgressState {
  return {
    currentChapter: "welcome-to-terminal",
    completedChapters: [],
    chapterProgress: {},
    totalXP: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    badges: [],
    easterEggUnlocked: false,
    lastResults: [],
    codeGolfRecords: {},
    xpHistory: {},
  };
}

function defaultSettings(): SettingsState {
  return {
    freeRoam: false,
    fontSize: 16,
    soundEnabled: true,
    hapticsEnabled: true,
    activeTheme: "default",
    codeGolfEnabled: false,
  };
}

function defaultBossLevel(): BossLevelState {
  return getDefaultBossLevel();
}

function todayKey(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function withXP(progress: ProgressState, amount: number): ProgressState {
  if (!Number.isFinite(amount) || amount <= 0) return progress;
  const totalXP = progress.totalXP + amount;
  const today = todayKey();
  return {
    ...progress,
    totalXP,
    level: getLevelFromXP(totalXP),
    xpHistory: {
      ...progress.xpHistory,
      [today]: (progress.xpHistory[today] ?? 0) + amount,
    },
  };
}

function mergeProgress(saved: SavedProgress): ProgressState {
  const progress: ProgressState = {
    ...defaultProgress(),
    ...saved,
    level: getLevelFromXP(saved.totalXP ?? 0),
    xpHistory: saved.xpHistory ?? {},
  };
  if (!getChapterById(progress.currentChapter)) {
    progress.currentChapter = "welcome-to-terminal";
  }
  return progress;
}

function mergeSettings(saved: SavedSettings): SettingsState {
  return { ...defaultSettings(), ...saved };
}

function mergeBossLevel(saved: SavedProgress["bossLevel"]): BossLevelState {
  return { ...defaultBossLevel(), ...(saved ?? {}) };
}

export const useAppStore = create<AppState>()((set) => ({
  progress: defaultProgress(),
  settings: defaultSettings(),
  bossLevel: defaultBossLevel(),

  setCurrentChapter: (id) =>
    set((s) => {
      if (!getChapterById(id) || s.progress.currentChapter === id) return s;
      return { progress: { ...s.progress, currentChapter: id } };
    }),

  completeTheory: (chapterId) =>
    set((s) => {
      const prev = s.progress.chapterProgress[chapterId];
      if (prev?.theoryDone) return s;
      const cp: ChapterProgress = {
        theoryDone: true,
        challengesCompleted: prev?.challengesCompleted ?? [],
        quizScore: prev?.quizScore ?? 0,
        funTaskDone: prev?.funTaskDone ?? false,
        xpEarned: (prev?.xpEarned ?? 0) + 50,
      };
      return {
        progress: withXP(
          {
            ...s.progress,
            chapterProgress: { ...s.progress.chapterProgress, [chapterId]: cp },
          },
          50,
        ),
      };
    }),

  completeChallenge: (chapterId, challengeId) =>
    set((s) => {
      const prev = s.progress.chapterProgress[chapterId];
      const existing = prev?.challengesCompleted ?? [];
      if (existing.includes(challengeId)) return s;
      const cp: ChapterProgress = {
        theoryDone: prev?.theoryDone ?? false,
        challengesCompleted: [...existing, challengeId],
        quizScore: prev?.quizScore ?? 0,
        funTaskDone: prev?.funTaskDone ?? false,
        xpEarned: (prev?.xpEarned ?? 0) + 50,
      };
      return {
        progress: withXP(
          {
            ...s.progress,
            chapterProgress: { ...s.progress.chapterProgress, [chapterId]: cp },
          },
          50,
        ),
      };
    }),

  setQuizScore: (chapterId, score) =>
    set((s) => {
      const prev = s.progress.chapterProgress[chapterId];
      const prevScore = prev?.quizScore ?? 0;
      const clamped = Math.max(0, Math.min(100, Math.round(score)));
      if (clamped <= prevScore) return s;
      const gained = clamped - prevScore;
      const cp: ChapterProgress = {
        theoryDone: prev?.theoryDone ?? false,
        challengesCompleted: prev?.challengesCompleted ?? [],
        quizScore: clamped,
        funTaskDone: prev?.funTaskDone ?? false,
        xpEarned: (prev?.xpEarned ?? 0) + gained,
      };
      return {
        progress: withXP(
          {
            ...s.progress,
            chapterProgress: { ...s.progress.chapterProgress, [chapterId]: cp },
          },
          gained,
        ),
      };
    }),

  completeFunTask: (chapterId) =>
    set((s) => {
      const prev = s.progress.chapterProgress[chapterId];
      if (prev?.funTaskDone) return s;
      const reward = getChapterById(chapterId)?.xpReward ?? 100;
      const cp: ChapterProgress = {
        theoryDone: prev?.theoryDone ?? false,
        challengesCompleted: prev?.challengesCompleted ?? [],
        quizScore: prev?.quizScore ?? 0,
        funTaskDone: true,
        xpEarned: (prev?.xpEarned ?? 0) + reward,
      };
      return {
        progress: withXP(
          {
            ...s.progress,
            chapterProgress: { ...s.progress.chapterProgress, [chapterId]: cp },
          },
          reward,
        ),
      };
    }),

  markChapterComplete: (chapterId) =>
    set((s) => {
      if (s.progress.completedChapters.includes(chapterId)) return s;
      return {
        progress: {
          ...s.progress,
          completedChapters: [...s.progress.completedChapters, chapterId],
        },
      };
    }),

  addXP: (amount) => set((s) => ({ progress: withXP(s.progress, amount) })),

  updateStreak: () =>
    set((s) => {
      const today = todayKey();
      const last = s.progress.lastActiveDate;
      let streak = s.progress.streak;
      if (last === today) return s;
      if (last) {
        const diff =
          (new Date(today).getTime() - new Date(last).getTime()) /
          (1000 * 60 * 60 * 24);
        streak = diff === 1 ? streak + 1 : 0;
      } else {
        streak = 1;
      }
      return { progress: { ...s.progress, streak, lastActiveDate: today } };
    }),

  setFreeRoam: (enabled) =>
    set((s) => ({ settings: { ...s.settings, freeRoam: enabled } })),

  setFontSize: (size) =>
    set((s) => ({
      settings: { ...s.settings, fontSize: Math.max(12, Math.min(24, size)) },
    })),

  setSoundEnabled: (enabled) =>
    set((s) => ({ settings: { ...s.settings, soundEnabled: enabled } })),

  setHapticsEnabled: (enabled) =>
    set((s) => ({ settings: { ...s.settings, hapticsEnabled: enabled } })),

  setActiveTheme: (theme) =>
    set((s) => ({
      settings: {
        ...s.settings,
        activeTheme: themes[theme] ? theme : "default",
      },
    })),

  setCodeGolfEnabled: (enabled) =>
    set((s) => ({ settings: { ...s.settings, codeGolfEnabled: enabled } })),

  unlockBossLevel: () =>
    set((s) => ({ bossLevel: { ...s.bossLevel, unlocked: true } })),

  setBossLevel: (level) =>
    set((s) => ({
      bossLevel: {
        ...s.bossLevel,
        currentBossLevel: Math.max(1, Math.min(10, level)),
      },
    })),

  appendBossCode: (code) =>
    set((s) => ({
      bossLevel: {
        ...s.bossLevel,
        bossProjectCode: s.bossLevel.bossProjectCode + code,
      },
    })),

  completeBossLevel: () =>
    set((s) => {
      const level = s.bossLevel.currentBossLevel;
      if (level >= 10) {
        if (s.bossLevel.defeated) return s;
        return {
          bossLevel: { ...s.bossLevel, unlocked: true, defeated: true },
          progress: withXP(s.progress, 200),
        };
      }
      return {
        bossLevel: {
          ...s.bossLevel,
          unlocked: true,
          currentBossLevel: level + 1,
          bossProjectCode: "",
        },
        progress: withXP(s.progress, 200),
      };
    }),

  addBadge: (badge) =>
    set((s) => ({
      progress: {
        ...s.progress,
        badges: s.progress.badges.includes(badge)
          ? s.progress.badges
          : [...s.progress.badges, badge],
      },
    })),

  resetProgress: () =>
    set(() => {
      clearAll();
      return {
        progress: defaultProgress(),
        settings: defaultSettings(),
        bossLevel: defaultBossLevel(),
      };
    }),

  loadProgress: () =>
    set(() => {
      const saved = getProgress();
      return {
        progress: mergeProgress(saved),
        settings: mergeSettings(getSettings()),
        bossLevel: mergeBossLevel(saved.bossLevel),
      };
    }),

  setEasterEggUnlocked: () =>
    set((s) => ({ progress: { ...s.progress, easterEggUnlocked: true } })),

  recordChallengeResult: (success) =>
    set((s) => {
      const lastResults = [...s.progress.lastResults, success].slice(-5);
      return { progress: { ...s.progress, lastResults } };
    }),

  recordCodeGolfScore: (challengeId, length) =>
    set((s) => {
      const prev = s.progress.codeGolfRecords[challengeId];
      if (prev !== undefined && prev <= length) return s;
      return {
        progress: {
          ...s.progress,
          codeGolfRecords: {
            ...s.progress.codeGolfRecords,
            [challengeId]: length,
          },
        },
      };
    }),
}));

useAppStore.subscribe(() => {
  const state = useAppStore.getState();
  const { progress, settings, bossLevel } = state;
  saveProgress({
    currentChapter: progress.currentChapter,
    completedChapters: progress.completedChapters,
    chapterProgress: progress.chapterProgress,
    totalXP: progress.totalXP,
    streak: progress.streak,
    lastActiveDate: progress.lastActiveDate,
    badges: progress.badges,
    easterEggUnlocked: progress.easterEggUnlocked,
    lastResults: progress.lastResults,
    codeGolfRecords: progress.codeGolfRecords,
    xpHistory: progress.xpHistory,
    bossLevel,
  });
  saveSettings({
    freeRoam: settings.freeRoam,
    fontSize: settings.fontSize,
    soundEnabled: settings.soundEnabled,
    hapticsEnabled: settings.hapticsEnabled,
    activeTheme: settings.activeTheme,
    codeGolfEnabled: settings.codeGolfEnabled,
  });
});
