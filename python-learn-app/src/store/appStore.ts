// Persisted v2 application store: XP, chapters, bosses, study tools and backup.
import { create } from "zustand";
import type {
  AppState,
  Bookmark,
  BookmarkSection,
  BossProgress,
  CertificateRecord,
  ChapterProgress,
  MissedQuestion,
  Note,
  ProgressState,
  RunHistoryEntry,
  SettingsState,
  Snippet,
} from "../data/types";
import {
  CHAPTERS,
  chapterChecklist,
  difficultyXP,
  emptyChapterProgress,
  getChapterById,
  getLevelFromXP,
  isChapterComplete,
  normalizeChapterProgress,
  quizPassScore,
} from "../data/chapters";
import { BOSSES, BOSS_UNLOCK_HP, getBossById } from "../data/bosses";
import { ACHIEVEMENT_MAP, BADGE_CATALOG } from "../data/achievements";
import { DAILY_QUESTS, pickDailyChallenge } from "../data/practice";
import { FLASHCARDS } from "../data/flashcards";
import {
  defaultAppState,
  defaultBossProgress,
  defaultProgress,
  defaultSettings,
  migrateLegacy,
  normalizeAppState,
  normalizeProgress,
  normalizeSettings,
} from "../utils/backup";
import {
  addDays,
  daysBetween,
  getDateKey,
  getWeekKey,
  nowIso,
} from "../utils/date";
import { useUiStore } from "./uiStore";

export const STORAGE_KEY = "pyquest.v2.state";
const LEGACY_PROGRESS_KEY = "python_learn_progress";
const LEGACY_SETTINGS_KEY = "python_learn_settings";

function notify(amount: number, label: string, levelUp = false, level = 1) {
  useUiStore.getState().push({ amount, label, levelUp, level });
}

export function loadInitialState(): AppState {
  if (typeof localStorage === "undefined") return defaultAppState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeAppState(JSON.parse(raw));
    const legacyProgress = localStorage.getItem(LEGACY_PROGRESS_KEY);
    const legacySettings = localStorage.getItem(LEGACY_SETTINGS_KEY);
    if (legacyProgress || legacySettings) {
      let lp: unknown = null;
      let ls: unknown = null;
      try {
        lp = legacyProgress ? JSON.parse(legacyProgress) : null;
      } catch {
        lp = null;
      }
      try {
        ls = legacySettings ? JSON.parse(legacySettings) : null;
      } catch {
        ls = null;
      }
      return migrateLegacy(lp, ls);
    }
  } catch {
    return defaultAppState();
  }
  return defaultAppState();
}

function snapshot(state: AppState): AppState {
  return {
    version: 2,
    progress: state.progress,
    settings: state.settings,
    snippets: state.snippets,
    activeSnippetId: state.activeSnippetId,
    history: state.history,
  };
}

export function saveState(state: AppState): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot(state)));
  } catch {
    // storage full or unavailable — progress stays in memory for this session
  }
}

/** Grant XP, record it in today's history and push a toast. */
function addXP(
  progress: ProgressState,
  amount: number,
  label: string,
  today: string,
): ProgressState {
  if (!Number.isFinite(amount) || amount <= 0) return progress;
  const before = getLevelFromXP(progress.totalXP);
  const totalXP = progress.totalXP + amount;
  const after = getLevelFromXP(totalXP);
  notify(amount, label, after > before, after);
  return {
    ...progress,
    totalXP,
    xpHistory: {
      ...progress.xpHistory,
      [today]: (progress.xpHistory[today] ?? 0) + amount,
    },
  };
}

function touch(progress: ProgressState, today: string): ProgressState {
  if (progress.lastActiveDate === today) return progress;
  let streak = 1;
  if (
    progress.lastActiveDate &&
    daysBetween(progress.lastActiveDate, today) === 1
  ) {
    streak = progress.streak + 1;
  }
  return {
    ...progress,
    streak,
    longestStreak: Math.max(progress.longestStreak, streak),
    lastActiveDate: today,
  };
}

function ensureDaily(progress: ProgressState, today: string): ProgressState {
  let next = progress;
  if (next.daily.date !== today) {
    next = {
      ...next,
      daily: {
        date: today,
        questsDone: [],
        counters: { steps: 0, practice: 0, flashcards: 0 },
      },
    };
  }
  if (next.dailyChallenge.date !== today) {
    const item = pickDailyChallenge(today);
    next = {
      ...next,
      dailyChallenge: { date: today, done: false, itemId: item?.id ?? null },
    };
  }
  return next;
}

function bumpCounter(
  progress: ProgressState,
  key: "steps" | "practice" | "flashcards",
  delta: number,
  today: string,
): ProgressState {
  const next: ProgressState = {
    ...progress,
    daily: {
      ...progress.daily,
      counters: {
        ...progress.daily.counters,
        [key]: (progress.daily.counters[key] ?? 0) + delta,
      },
    },
  };
  let result = next;
  for (const quest of DAILY_QUESTS) {
    if (quest.counter !== key) continue;
    const done = result.daily.counters[key] >= quest.target;
    if (done && !result.daily.questsDone.includes(quest.id)) {
      result = {
        ...result,
        daily: {
          ...result.daily,
          questsDone: [...result.daily.questsDone, quest.id],
        },
      };
      result = addXP(result, quest.xp, `Daily quest: ${quest.label}`, today);
    }
  }
  return result;
}

export function syncBadges(progress: ProgressState): ProgressState {
  const earned: string[] = [];
  for (const a of Object.values(ACHIEVEMENT_MAP)) {
    try {
      if (a.check(progress)) earned.push(a.id);
    } catch {
      // ignore malformed progress
    }
  }
  for (const boss of BOSSES) {
    if (progress.bosses[boss.id]?.defeated) earned.push(boss.badgeId);
  }
  const fresh = earned.filter((id) => !progress.badges.includes(id));
  if (fresh.length === 0) return progress;
  for (const id of fresh) {
    const meta = BADGE_CATALOG.find((b) => b.id === id);
    notify(0, `Badge unlocked: ${meta?.name ?? id}`);
  }
  return { ...progress, badges: [...progress.badges, ...fresh] };
}

function chapterOf(
  progress: ProgressState,
  chapterId: string,
): ChapterProgress {
  return normalizeChapterProgress(progress.chapters[chapterId]);
}

function putChapter(
  progress: ProgressState,
  chapterId: string,
  cp: ChapterProgress,
): ProgressState {
  return { ...progress, chapters: { ...progress.chapters, [chapterId]: cp } };
}

function finalizeChapter(
  progress: ProgressState,
  chapterId: string,
  today: string,
  withBadges = true,
): ProgressState {
  let next = progress;
  const chapter = getChapterById(chapterId);
  const cp = next.chapters[chapterId];
  if (!chapter || !cp) return next;
  if (isChapterComplete(cp) && !next.completedChapters.includes(chapterId)) {
    next = {
      ...next,
      completedChapters: [...next.completedChapters, chapterId],
    };
    next = addXP(
      next,
      chapter.xpReward,
      `Chapter complete: ${chapter.title}`,
      today,
    );
  }
  return withBadges ? syncBadges(next) : next;
}

function progressWithChapter(
  state: AppState,
  chapterId: string,
  update: (cp: ChapterProgress) => ChapterProgress | null,
  mutate?: (progress: ProgressState, today: string) => ProgressState,
): { progress: ProgressState } | null {
  const today = getDateKey();
  const base = touch(ensureDaily(state.progress, today), today);
  const cp = chapterOf(base, chapterId);
  const updated = update(cp);
  if (!updated) return null;
  let progress = putChapter(base, chapterId, updated);
  if (mutate) progress = mutate(progress, today);
  progress = finalizeChapter(progress, chapterId, today);
  return { progress };
}

function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function flashcardDueCount(
  progress: ProgressState,
  today: string = getDateKey(),
): number {
  return FLASHCARDS.filter((card) => {
    const fp = progress.flashcards[card.id];
    return !fp || !fp.due || fp.due <= today;
  }).length;
}

export function weekXP(
  progress: ProgressState,
  today: string = getDateKey(),
): number {
  const start = addDays(today, -6);
  return Object.entries(progress.xpHistory).reduce(
    (sum, [day, xp]) => (day >= start && day <= today ? sum + xp : sum),
    0,
  );
}

export function certificateEligible(
  progress: ProgressState,
  type: CertificateRecord["type"],
): boolean {
  if (type === "core")
    return CHAPTERS.slice(0, 24).every((c) =>
      isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
    );
  if (type === "mastery")
    return CHAPTERS.slice(24).every((c) =>
      isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
    );
  return BOSSES.every((b) => progress.bosses[b.id]?.defeated);
}

export interface AppStore extends AppState {
  // chapter progress
  markTheoryRead: (chapterId: string, pageIndex: number) => void;
  markExampleViewed: (chapterId: string, index: number) => void;
  markRecapRead: (chapterId: string) => void;
  completeChallenge: (chapterId: string, challengeIndex: number) => void;
  submitQuiz: (
    chapterId: string,
    score: number,
    total: number,
    missed: MissedQuestion[],
    results?: (0 | 1)[],
  ) => { passed: boolean; newlyPassed: boolean };
  completeFunTask: (chapterId: string) => void;
  setCurrentChapter: (chapterId: string) => void;
  // practice
  recordPractice: (correct: boolean) => void;
  recordSprint: (
    correct: number,
    total: number,
  ) => { improved: boolean; xp: number };
  completeDailyChallenge: (correct: boolean) => { awarded: boolean };
  // missed questions
  addMissedQuestion: (q: MissedQuestion) => void;
  removeMissedQuestion: (id: string) => void;
  clearMissedQuestions: () => void;
  // flashcard / study
  reviewFlashcard: (cardId: string, quality: 0 | 1 | 2 | 3) => void;
  addNote: (chapterId: string, text: string) => void;
  updateNote: (id: string, text: string) => void;
  deleteNote: (id: string) => void;
  toggleBookmark: (
    chapterId: string,
    section: BookmarkSection,
    index: number,
    title: string,
  ) => void;
  removeBookmark: (id: string) => void;
  // bosses
  startBossAttempt: (bossId: string) => void;
  recordBossStage: (
    bossId: string,
    stageId: string,
    success: boolean,
    project?: { code: string; template: string },
  ) => { defeatedNow: boolean };
  // weekly + certificates
  claimWeeklyReward: () => boolean;
  issueCertificate: (
    type: CertificateRecord["type"],
  ) => CertificateRecord | null;
  // snippets & history
  createSnippet: (
    input?: Partial<Pick<Snippet, "title" | "code" | "stdin">>,
  ) => string;
  updateSnippet: (
    id: string,
    patch: Partial<Pick<Snippet, "title" | "code" | "stdin">>,
  ) => void;
  deleteSnippet: (id: string) => void;
  setActiveSnippet: (id: string | null) => void;
  addHistory: (entry: Omit<RunHistoryEntry, "id">) => void;
  // settings & data
  updateSettings: (patch: Partial<SettingsState>) => void;
  importState: (state: AppState) => void;
  resetProgress: () => void;
}

const initialState = loadInitialState();

export const useAppStore = create<AppStore>()((set, get) => ({
  ...initialState,

  markTheoryRead: (chapterId, pageIndex) =>
    set((s) => {
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      if (cp.theoryRead.includes(pageIndex)) return {};
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        theoryRead: [...cp.theoryRead, pageIndex].sort((a, b) => a - b),
        xpEarned: cp.xpEarned + 5,
      });
      progress = addXP(progress, 5, "Theory page read", today);
      progress = bumpCounter(progress, "steps", 1, today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    }),

  markExampleViewed: (chapterId, index) =>
    set((s) => {
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      if (cp.examplesViewed.includes(index)) return {};
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        examplesViewed: [...cp.examplesViewed, index].sort((a, b) => a - b),
        xpEarned: cp.xpEarned + 5,
      });
      progress = addXP(progress, 5, "Example viewed", today);
      progress = bumpCounter(progress, "steps", 1, today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    }),

  markRecapRead: (chapterId) =>
    set((s) => {
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      if (cp.recapRead) return {};
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        recapRead: true,
        xpEarned: cp.xpEarned + 10,
      });
      progress = addXP(progress, 10, "Recap reviewed", today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    }),

  completeChallenge: (chapterId, challengeIndex) =>
    set((s) => {
      const chapter = getChapterById(chapterId);
      if (!chapter) return {};
      const key = String(challengeIndex);
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      if (cp.challengesDone.includes(key)) return {};
      const xp = difficultyXP(
        chapter.challenges[challengeIndex]?.difficulty ?? "easy",
      );
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        challengesDone: [...cp.challengesDone, key],
        xpEarned: cp.xpEarned + xp,
      });
      progress = addXP(progress, xp, "Coding challenge solved", today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    }),

  submitQuiz: (chapterId, score, total, missed, results = []) => {
    const chapter = getChapterById(chapterId);
    if (!chapter) return { passed: false, newlyPassed: false };
    let outcome = { passed: false, newlyPassed: false };
    set((s) => {
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      const passMark = quizPassScore(chapter.quiz.length);
      const passed = score >= passMark;
      const newlyPassed = passed && !cp.quizPassed;
      outcome = { passed, newlyPassed };
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        quizBest: Math.max(cp.quizBest, score),
        quizPassed: cp.quizPassed || passed,
        xpEarned: cp.xpEarned + (newlyPassed ? 40 : 0),
      });
      if (newlyPassed) progress = addXP(progress, 40, "Quiz passed", today);
      if (missed.length > 0) {
        const existing = new Set(progress.quizMissed.map((m) => m.id));
        progress = {
          ...progress,
          quizMissed: [
            ...progress.quizMissed,
            ...missed.filter((m) => !existing.has(m.id)),
          ],
        };
      }
      if (results.length > 0)
        progress = { ...progress, lastResults: results.slice(-20) };
      progress = {
        ...progress,
        practiceStats: {
          answered: progress.practiceStats.answered + (total || 0),
          correct: progress.practiceStats.correct + (score || 0),
        },
      };
      progress = bumpCounter(progress, "practice", total || 0, today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    });
    return outcome;
  },

  completeFunTask: (chapterId) =>
    set((s) => {
      const today = getDateKey();
      const base = ensureDaily(s.progress, today);
      const cp = chapterOf(base, chapterId);
      if (cp.funTaskDone) return {};
      let progress: ProgressState = touch(base, today);
      progress = putChapter(progress, chapterId, {
        ...cp,
        funTaskDone: true,
        xpEarned: cp.xpEarned + 25,
      });
      progress = addXP(progress, 25, "Fun task completed", today);
      progress = finalizeChapter(progress, chapterId, today);
      return { progress };
    }),

  setCurrentChapter: (chapterId) =>
    set((s) => {
      if (!getChapterById(chapterId) || s.progress.currentChapter === chapterId)
        return {};
      return { progress: { ...s.progress, currentChapter: chapterId } };
    }),

  recordPractice: (correct) =>
    set((s) => {
      const today = getDateKey();
      let progress = touch(ensureDaily(s.progress, today), today);
      progress = {
        ...progress,
        practiceStats: {
          answered: progress.practiceStats.answered + 1,
          correct: progress.practiceStats.correct + (correct ? 1 : 0),
        },
      };
      if (correct) progress = addXP(progress, 5, "Practice correct", today);
      progress = bumpCounter(progress, "practice", 1, today);
      progress = syncBadges(progress);
      return { progress };
    }),

  recordSprint: (correct, total) => {
    let result = { improved: false, xp: 0 };
    set((s) => {
      const today = getDateKey();
      let progress = touch(ensureDaily(s.progress, today), today);
      const prev = progress.sprint;
      const prevBest = prev?.bestCorrect ?? -1;
      const improved =
        correct > prevBest ||
        (prev !== null && correct === prevBest && total <= prev.bestTotal);
      let xp = 0;
      if (correct > prevBest)
        xp = Math.max(0, correct - Math.max(0, prevBest)) * 5;
      if (improved && correct === total && total >= 5) xp += 10;
      if (improved) {
        progress = {
          ...progress,
          sprint: { date: today, bestCorrect: correct, bestTotal: total },
        };
      }
      progress = {
        ...progress,
        practiceStats: {
          answered: progress.practiceStats.answered + total,
          correct: progress.practiceStats.correct + correct,
        },
      };
      if (xp > 0) progress = addXP(progress, xp, "Sprint complete", today);
      progress = bumpCounter(progress, "practice", total, today);
      progress = syncBadges(progress);
      result = { improved, xp };
      return { progress };
    });
    return result;
  },

  completeDailyChallenge: (correct) => {
    let awarded = false;
    set((s) => {
      const today = getDateKey();
      let progress = touch(ensureDaily(s.progress, today), today);
      if (
        progress.dailyChallenge.date === today &&
        !progress.dailyChallenge.done &&
        correct
      ) {
        progress = {
          ...progress,
          dailyChallenge: { ...progress.dailyChallenge, done: true },
        };
        progress = addXP(progress, 50, "Daily challenge solved", today);
        progress = bumpCounter(progress, "practice", 1, today);
        progress = syncBadges(progress);
        awarded = true;
      }
      return { progress };
    });
    return { awarded };
  },

  addMissedQuestion: (q) =>
    set((s) => {
      if (s.progress.quizMissed.some((m) => m.id === q.id)) return {};
      return {
        progress: { ...s.progress, quizMissed: [...s.progress.quizMissed, q] },
      };
    }),

  removeMissedQuestion: (id) =>
    set((s) => ({
      progress: {
        ...s.progress,
        quizMissed: s.progress.quizMissed.filter((m) => m.id !== id),
      },
    })),

  clearMissedQuestions: () =>
    set((s) => ({ progress: { ...s.progress, quizMissed: [] } })),

  reviewFlashcard: (cardId, quality) =>
    set((s) => {
      const today = getDateKey();
      let progress = touch(ensureDaily(s.progress, today), today);
      const prev = progress.flashcards[cardId] ?? {
        due: "",
        interval: 0,
        ease: 2.5,
        reps: 0,
        lapses: 0,
      };
      let { interval, ease, reps, lapses } = prev;
      if (quality < 2) {
        lapses += 1;
        reps = 0;
        interval = 1;
        ease = Math.max(1.3, ease - 0.2);
      } else {
        reps += 1;
        if (reps === 1) interval = 1;
        else if (reps === 2) interval = 3;
        else
          interval = Math.max(
            1,
            Math.round(interval * ease * (quality === 3 ? 1.2 : 1)),
          );
        ease = Math.min(3, ease + (quality === 3 ? 0.1 : 0));
      }
      const due = addDays(today, interval);
      progress = {
        ...progress,
        flashcards: {
          ...progress.flashcards,
          [cardId]: { due, interval, ease, reps, lapses },
        },
      };
      progress = addXP(progress, 1, "Flashcard reviewed", today);
      progress = bumpCounter(progress, "flashcards", 1, today);
      progress = syncBadges(progress);
      return { progress };
    }),

  addNote: (chapterId, text) =>
    set((s) => {
      const trimmed = text.trim();
      if (!trimmed) return {};
      const note: Note = {
        id: newId("note"),
        chapterId,
        text: trimmed,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      const progress = syncBadges({
        ...s.progress,
        notes: [note, ...s.progress.notes],
      });
      return { progress };
    }),

  updateNote: (id, text) =>
    set((s) => {
      const trimmed = text.trim();
      if (!trimmed) return {};
      return {
        progress: {
          ...s.progress,
          notes: s.progress.notes.map((n) =>
            n.id === id ? { ...n, text: trimmed, updatedAt: nowIso() } : n,
          ),
        },
      };
    }),

  deleteNote: (id) =>
    set((s) => ({
      progress: {
        ...s.progress,
        notes: s.progress.notes.filter((n) => n.id !== id),
      },
    })),

  toggleBookmark: (chapterId, section, index, title) =>
    set((s) => {
      const id = `${chapterId}:${section}:${index}`;
      const exists = s.progress.bookmarks.some((b) => b.id === id);
      if (exists) {
        return {
          progress: {
            ...s.progress,
            bookmarks: s.progress.bookmarks.filter((b) => b.id !== id),
          },
        };
      }
      const bookmark: Bookmark = {
        id,
        chapterId,
        section,
        index,
        title,
        createdAt: nowIso(),
      };
      const progress = syncBadges({
        ...s.progress,
        bookmarks: [...s.progress.bookmarks, bookmark],
      });
      return { progress };
    }),

  removeBookmark: (id) =>
    set((s) => ({
      progress: {
        ...s.progress,
        bookmarks: s.progress.bookmarks.filter((b) => b.id !== id),
      },
    })),

  startBossAttempt: (bossId) =>
    set((s) => {
      const prev = s.progress.bosses[bossId] ?? defaultBossProgress();
      return {
        progress: {
          ...s.progress,
          bosses: {
            ...s.progress.bosses,
            [bossId]: { ...prev, attempts: prev.attempts + 1 },
          },
        },
      };
    }),

  recordBossStage: (bossId, stageId, success, project) => {
    let defeatedNow = false;
    set((s) => {
      const boss = getBossById(bossId);
      if (!boss) return {};
      const stageIndex = boss.stages.findIndex((st) => st.id === stageId);
      const stage = boss.stages[stageIndex];
      if (!stage) return {};
      const prev: BossProgress =
        s.progress.bosses[bossId] ?? defaultBossProgress();
      if (!success) {
        const progress = syncBadges({
          ...s.progress,
          bosses: {
            ...s.progress.bosses,
            [bossId]: { ...prev, attempts: prev.attempts + 1 },
          },
        });
        return { progress };
      }
      const today = getDateKey();
      const already = prev.stagesDone.includes(stageId);
      let progress = touch(ensureDaily(s.progress, today), today);
      const bp: BossProgress = {
        ...prev,
        bestStage: Math.max(prev.bestStage, stageIndex + 1),
        stagesDone: already ? prev.stagesDone : [...prev.stagesDone, stageId],
        projectCode: project ? project.code : prev.projectCode,
        template: project ? project.template : prev.template,
      };
      if (!already)
        progress = addXP(
          progress,
          stage.xp,
          `Boss stage: ${stage.title}`,
          today,
        );
      const allDone = boss.stages.every((st) => bp.stagesDone.includes(st.id));
      if (allDone && !bp.defeated) {
        bp.defeated = true;
        bp.defeatedAt = nowIso();
        defeatedNow = true;
        progress = addXP(
          progress,
          boss.rewardXP,
          `${boss.name} defeated!`,
          today,
        );
      }
      progress = { ...progress, bosses: { ...progress.bosses, [bossId]: bp } };
      progress = syncBadges(progress);
      return { progress };
    });
    return { defeatedNow };
  },

  claimWeeklyReward: () => {
    const state = get();
    const today = getDateKey();
    const week = getWeekKey();
    if (state.progress.weeklyRewardWeek === week) return false;
    if (weekXP(state.progress, today) < state.settings.weeklyGoalXP)
      return false;
    set((s) => {
      let progress = addXP(s.progress, 100, "Weekly goal reached", today);
      progress = syncBadges({ ...progress, weeklyRewardWeek: week });
      return { progress };
    });
    return true;
  },

  issueCertificate: (type) => {
    const state = get();
    if (!certificateEligible(state.progress, type)) return null;
    const existing = state.progress.certificates.find((c) => c.type === type);
    if (existing) return existing;
    const record: CertificateRecord = {
      id: `CERT-${type.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      type,
      name: state.settings.profileName || "Learner",
      date: getDateKey(),
      xp: state.progress.totalXP,
    };
    set((s) => ({
      progress: {
        ...s.progress,
        certificates: [...s.progress.certificates, record],
      },
    }));
    return record;
  },

  createSnippet: (input) => {
    const id = newId("snip");
    const now = Date.now();
    const snippet: Snippet = {
      id,
      title: input?.title?.trim() || "Untitled snippet",
      code: input?.code ?? '# New snippet\nprint("Hello, PyQuest!")\n',
      stdin: input?.stdin ?? "",
      createdAt: now,
      updatedAt: now,
    };
    set((s) => ({ snippets: [snippet, ...s.snippets], activeSnippetId: id }));
    return id;
  },

  updateSnippet: (id, patch) =>
    set((s) => ({
      snippets: s.snippets.map((sn) =>
        sn.id === id
          ? {
              ...sn,
              ...patch,
              title: patch.title !== undefined ? patch.title : sn.title,
              updatedAt: Date.now(),
            }
          : sn,
      ),
    })),

  deleteSnippet: (id) =>
    set((s) => {
      const snippets = s.snippets.filter((sn) => sn.id !== id);
      const activeSnippetId =
        s.activeSnippetId === id
          ? (snippets[0]?.id ?? null)
          : s.activeSnippetId;
      return { snippets, activeSnippetId };
    }),

  setActiveSnippet: (id) => set({ activeSnippetId: id }),

  addHistory: (entry) =>
    set((s) => ({
      history: [{ ...entry, id: newId("run") }, ...s.history].slice(0, 30),
    })),

  updateSettings: (patch) =>
    set((s) => ({ settings: normalizeSettings({ ...s.settings, ...patch }) })),

  importState: (state) => {
    const clean = normalizeAppState(state);
    set({ ...clean });
    saveState(clean);
    useUiStore.getState().clear();
    notify(0, "Backup restored");
  },

  resetProgress: () => {
    set((s) => ({
      progress: defaultProgress(),
      snippets: [...s.snippets],
      history: [],
      activeSnippetId: s.activeSnippetId,
    }));
    useUiStore.getState().clear();
  },
}));

useAppStore.subscribe((state) => {
  saveState(state);
});

// Re-export helpers used across screens.
export {
  BOSS_UNLOCK_HP,
  defaultProgress,
  defaultSettings,
  chapterChecklist,
  flashcardDueCount,
};
