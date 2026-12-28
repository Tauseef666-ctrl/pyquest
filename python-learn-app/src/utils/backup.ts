// Backup validation and (de)serialisation for all persisted progress.
import type {
  AppState,
  ProgressState,
  SettingsState,
  BossProgress,
  ChapterProgress,
} from "../data/types";
import {
  CHAPTERS,
  emptyChapterProgress,
  normalizeChapterProgress,
  xpForLevel,
} from "../data/chapters";
import { getTheme } from "../data/themes";
import { BADGE_CATALOG } from "../data/achievements";

const CHAPTER_IDS = new Set(CHAPTERS.map((c) => c.id));

export function defaultProgress(): ProgressState {
  return {
    currentChapter: CHAPTERS[0].id,
    completedChapters: [],
    chapters: {},
    totalXP: 0,
    streak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    xpHistory: {},
    badges: [],
    lastResults: [],
    bosses: {},
    quizMissed: [],
    notes: [],
    bookmarks: [],
    flashcards: {},
    daily: {
      date: "",
      questsDone: [],
      counters: { steps: 0, practice: 0, flashcards: 0 },
    },
    weeklyRewardWeek: null,
    certificates: [],
    dailyChallenge: { date: "", done: false, itemId: null },
    sprint: null,
    practiceStats: { answered: 0, correct: 0 },
  };
}

export function defaultSettings(): SettingsState {
  return {
    freeRoam: false,
    fontSize: 16,
    soundEnabled: true,
    hapticsEnabled: true,
    activeTheme: "default",
    reminderEnabled: false,
    reminderTime: "19:00",
    weeklyGoalXP: 300,
    profileName: "Learner",
  };
}

export function defaultBossProgress(): BossProgress {
  return {
    defeated: false,
    bestStage: 0,
    attempts: 0,
    defeatedAt: null,
    stagesDone: [],
  };
}

export function defaultAppState(): AppState {
  return {
    version: 2,
    progress: defaultProgress(),
    settings: defaultSettings(),
    snippets: [],
    activeSnippetId: null,
    history: [],
  };
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function num(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function str(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function bool(v: unknown, fallback = false): boolean {
  return typeof v === "boolean" ? v : fallback;
}

function stringArray(v: unknown): string[] {
  return Array.isArray(v)
    ? v.filter((x): x is string => typeof x === "string")
    : [];
}

export function normalizeProgress(raw: unknown): ProgressState {
  const base = defaultProgress();
  if (!isObject(raw)) return base;
  const chapters: Record<string, ChapterProgress> = {};
  if (isObject(raw.chapters)) {
    for (const [id, cp] of Object.entries(raw.chapters)) {
      if (!CHAPTER_IDS.has(id) || !isObject(cp)) continue;
      const n = normalizeChapterProgress(cp as Partial<ChapterProgress>);
      chapters[id] = {
        ...emptyChapterProgress(),
        ...n,
        quizBest: num(cp.quizBest),
        quizPassed: bool(cp.quizPassed),
        funTaskDone: bool(cp.funTaskDone),
        recapRead: bool(cp.recapRead),
        xpEarned: num(cp.xpEarned),
      };
    }
  }
  const bosses: Record<string, BossProgress> = {};
  if (isObject(raw.bosses)) {
    for (const [id, b] of Object.entries(raw.bosses)) {
      if (!isObject(b)) continue;
      bosses[id] = {
        defeated: bool(b.defeated),
        bestStage: num(b.bestStage),
        attempts: num(b.attempts),
        defeatedAt: typeof b.defeatedAt === "string" ? b.defeatedAt : null,
        stagesDone: stringArray(b.stagesDone),
        projectCode:
          typeof b.projectCode === "string" ? b.projectCode : undefined,
        template: typeof b.template === "string" ? b.template : undefined,
      };
    }
  }
  const dailyRaw = isObject(raw.daily) ? raw.daily : {};
  const countersRaw = isObject(dailyRaw.counters) ? dailyRaw.counters : {};
  const xpHistory: Record<string, number> = {};
  if (isObject(raw.xpHistory)) {
    for (const [k, v] of Object.entries(raw.xpHistory)) {
      if (typeof v === "number" && Number.isFinite(v)) xpHistory[k] = v;
    }
  }
  const knownBadges = new Set(BADGE_CATALOG.map((b) => b.id));
  const dcRaw = isObject(raw.dailyChallenge) ? raw.dailyChallenge : {};
  const sprintRaw = raw.sprint;
  const psRaw = isObject(raw.practiceStats) ? raw.practiceStats : {};
  const currentChapter = CHAPTER_IDS.has(str(raw.currentChapter))
    ? str(raw.currentChapter)
    : base.currentChapter;

  return {
    currentChapter,
    completedChapters: stringArray(raw.completedChapters).filter((id) =>
      CHAPTER_IDS.has(id),
    ),
    chapters,
    totalXP: Math.max(0, num(raw.totalXP)),
    streak: Math.max(0, num(raw.streak)),
    longestStreak: Math.max(0, num(raw.longestStreak, num(raw.streak))),
    lastActiveDate:
      typeof raw.lastActiveDate === "string" ? raw.lastActiveDate : null,
    xpHistory,
    badges: stringArray(raw.badges).filter((b) => knownBadges.has(b)),
    lastResults: Array.isArray(raw.lastResults)
      ? raw.lastResults.filter((r): r is 0 | 1 => r === 0 || r === 1)
      : [],
    bosses,
    quizMissed: Array.isArray(raw.quizMissed)
      ? raw.quizMissed.filter(isObject).map((m, i) => ({
          id: str(m.id, `missed-${i}`),
          chapterId: typeof m.chapterId === "string" ? m.chapterId : null,
          question: str(m.question),
          code: typeof m.code === "string" ? m.code : undefined,
          options: Array.isArray(m.options)
            ? stringArray(m.options)
            : undefined,
          answer: str(m.answer),
          explanation: str(m.explanation),
          chosen: typeof m.chosen === "string" ? m.chosen : undefined,
          addedAt: str(m.addedAt, new Date().toISOString()),
        }))
      : [],
    notes: Array.isArray(raw.notes)
      ? raw.notes.filter(isObject).map((n, i) => ({
          id: str(n.id, `note-${i}`),
          chapterId: str(n.chapterId),
          text: str(n.text),
          createdAt: str(n.createdAt),
          updatedAt: str(n.updatedAt),
        }))
      : [],
    bookmarks: Array.isArray(raw.bookmarks)
      ? raw.bookmarks.filter(isObject).map((b, i) => ({
          id: str(b.id, `bm-${i}`),
          chapterId: str(b.chapterId),
          section: ([
            "theory",
            "example",
            "challenge",
            "quiz",
            "funTask",
          ].includes(str(b.section))
            ? str(b.section)
            : "theory") as import("../data/types").BookmarkSection,
          index: num(b.index),
          title: str(b.title),
          createdAt: str(b.createdAt),
        }))
      : [],
    flashcards: isObject(raw.flashcards)
      ? Object.fromEntries(
          Object.entries(raw.flashcards)
            .filter(([, v]) => isObject(v))
            .map(([k, v]) => {
              const f = v as Record<string, unknown>;
              return [
                k,
                {
                  due: str(f.due),
                  interval: num(f.interval, 0),
                  ease: num(f.ease, 2.5),
                  reps: num(f.reps),
                  lapses: num(f.lapses),
                },
              ];
            }),
        )
      : {},
    daily: {
      date: str(dailyRaw.date),
      questsDone: stringArray(dailyRaw.questsDone),
      counters: {
        steps: num(countersRaw.steps),
        practice: num(countersRaw.practice),
        flashcards: num(countersRaw.flashcards),
      },
    },
    weeklyRewardWeek:
      typeof raw.weeklyRewardWeek === "string" ? raw.weeklyRewardWeek : null,
    certificates: Array.isArray(raw.certificates)
      ? raw.certificates.filter(isObject).map((c, i) => ({
          id: str(c.id, `cert-${i}`),
          type: (["core", "mastery", "bosses"].includes(str(c.type))
            ? str(c.type)
            : "core") as "core" | "mastery" | "bosses",
          name: str(c.name),
          date: str(c.date),
          xp: num(c.xp),
        }))
      : [],
    dailyChallenge: {
      date: str(dcRaw.date),
      done: bool(dcRaw.done),
      itemId: typeof dcRaw.itemId === "string" ? dcRaw.itemId : null,
    },
    sprint: isObject(sprintRaw)
      ? {
          date: str(sprintRaw.date),
          bestCorrect: num(sprintRaw.bestCorrect),
          bestTotal: num(sprintRaw.bestTotal),
        }
      : null,
    practiceStats: {
      answered: num(psRaw.answered),
      correct: num(psRaw.correct),
    },
  };
}

export function normalizeSettings(raw: unknown): SettingsState {
  const base = defaultSettings();
  if (!isObject(raw)) return base;
  const themeId = str(raw.activeTheme, "default");
  const fontSize = num(raw.fontSize, base.fontSize);
  return {
    freeRoam: bool(raw.freeRoam),
    fontSize: Math.min(22, Math.max(13, Math.round(fontSize))),
    soundEnabled: bool(raw.soundEnabled, true),
    hapticsEnabled: bool(raw.hapticsEnabled, true),
    activeTheme:
      themeId in { default: 1, cobalt: 1, ember: 1, violet: 1, terminal: 1 }
        ? themeId
        : getTheme(themeId).id,
    reminderEnabled: bool(raw.reminderEnabled),
    reminderTime: /^\d{2}:\d{2}$/.test(str(raw.reminderTime))
      ? str(raw.reminderTime)
      : base.reminderTime,
    weeklyGoalXP: Math.min(
      5000,
      Math.max(50, num(raw.weeklyGoalXP, base.weeklyGoalXP)),
    ),
    profileName:
      str(raw.profileName, base.profileName).slice(0, 40) || base.profileName,
  };
}

export function normalizeAppState(raw: unknown): AppState {
  const base = defaultAppState();
  if (!isObject(raw)) return base;
  const snippets = Array.isArray(raw.snippets)
    ? raw.snippets.filter(isObject).map((s, i) => ({
        id: str(s.id, `snip-${i}`),
        title: str(s.title, "Untitled"),
        code: str(s.code),
        stdin: str(s.stdin),
        createdAt: num(s.createdAt, Date.now()),
        updatedAt: num(s.updatedAt, Date.now()),
      }))
    : [];
  const history = Array.isArray(raw.history)
    ? raw.history
        .filter(isObject)
        .slice(0, 30)
        .map((h, i) => ({
          id: str(h.id, `run-${i}`),
          title: str(h.title, "Snippet"),
          code: str(h.code),
          stdin: str(h.stdin),
          output: str(h.output),
          error: typeof h.error === "string" ? h.error : null,
          durationMs: num(h.durationMs),
          at: num(h.at, Date.now()),
        }))
    : [];
  const activeSnippetId =
    typeof raw.activeSnippetId === "string" &&
    snippets.some((s) => s.id === raw.activeSnippetId)
      ? raw.activeSnippetId
      : (snippets[0]?.id ?? null);
  return {
    version: 2,
    progress: normalizeProgress(raw.progress),
    settings: normalizeSettings(raw.settings),
    snippets,
    activeSnippetId,
    history,
  };
}

/** Parse and validate a backup JSON string. Returns a ready-to-use AppState or an error. */
export function parseBackup(
  text: string,
): { ok: true; state: AppState } | { ok: false; error: string } {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: "That file is not valid JSON." };
  }
  if (!isObject(data))
    return { ok: false, error: "Backup must be a JSON object." };
  if (data.version !== 2 && !isObject(data.progress)) {
    return {
      ok: false,
      error:
        "This does not look like a PyQuest backup (missing progress data).",
    };
  }
  if (data.version !== undefined && data.version !== 2) {
    return {
      ok: false,
      error: `Unsupported backup version: ${String(data.version)}.`,
    };
  }
  return { ok: true, state: normalizeAppState(data) };
}

export function serializeBackup(state: AppState): string {
  return JSON.stringify(
    {
      app: "pyquest",
      version: 2,
      exportedAt: new Date().toISOString(),
      progress: state.progress,
      settings: state.settings,
      snippets: state.snippets,
      activeSnippetId: state.activeSnippetId,
      history: state.history,
    },
    null,
    2,
  );
}

/** Convert the v1 localStorage data shape into a v2 AppState. */
export function migrateLegacy(
  legacyProgress: unknown,
  legacySettings: unknown,
): AppState {
  const state = defaultAppState();
  if (isObject(legacySettings)) {
    state.settings = normalizeSettings({
      freeRoam: legacySettings.freeRoam,
      fontSize: legacySettings.fontSize,
      soundEnabled: legacySettings.soundEnabled,
      hapticsEnabled: legacySettings.hapticsEnabled,
      activeTheme: "default",
    });
  }
  if (!isObject(legacyProgress)) return state;
  const p = legacyProgress;
  const chapters: Record<string, ChapterProgress> = {};
  if (isObject(p.chapterProgress)) {
    for (const [id, cp] of Object.entries(p.chapterProgress)) {
      if (!CHAPTER_IDS.has(id) || !isObject(cp)) continue;
      const quizScore = num(cp.quizScore);
      chapters[id] = {
        theoryRead: cp.theoryDone ? [0] : [],
        examplesViewed: [],
        challengesDone: stringArray(cp.challengesCompleted),
        quizBest: quizScore,
        quizPassed: quizScore >= 60,
        funTaskDone: bool(cp.funTaskDone),
        recapRead: false,
        xpEarned: num(cp.xpEarned),
      };
    }
  }
  const completed = stringArray(p.completedChapters).filter((id) =>
    CHAPTER_IDS.has(id),
  );
  for (const id of completed) {
    const cp = chapters[id] ?? normalizeChapterProgress();
    chapters[id] = {
      ...cp,
      theoryRead: cp.theoryRead.length ? cp.theoryRead : [0],
      challengesDone: cp.challengesDone.length ? cp.challengesDone : ["legacy"],
      quizPassed: true,
      funTaskDone: true,
    };
  }
  const bosses: Record<string, BossProgress> = {};
  if (isObject(p.bossLevel) && bool(p.bossLevel.defeated)) {
    bosses["game-maker"] = {
      defeated: true,
      bestStage: 4,
      attempts: 1,
      defeatedAt: null,
      stagesDone: ["final-game"],
    };
  }
  state.progress = normalizeProgress({
    currentChapter: CHAPTER_IDS.has(str(p.currentChapter))
      ? str(p.currentChapter)
      : CHAPTERS[0].id,
    completedChapters: completed,
    chapters,
    totalXP: num(p.totalXP),
    streak: num(p.streak),
    longestStreak: num(p.streak),
    lastActiveDate:
      typeof p.lastActiveDate === "string" ? p.lastActiveDate : null,
    xpHistory: p.xpHistory,
    badges: [],
    lastResults: Array.isArray(p.lastResults)
      ? p.lastResults
          .map((r) => (r ? 1 : 0))
          .filter((r): r is 0 | 1 => r === 0 || r === 1)
      : [],
    bosses,
  });
  return state;
}

export function levelForXP(xp: number): number {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  return level;
}
