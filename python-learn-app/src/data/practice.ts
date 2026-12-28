// Practice helpers: pools, daily challenge selection, daily quests and topic metadata.
import type {
  Chapter,
  PracticeChallengeItem,
  PracticeItem,
  ProgressState,
} from "./types";
import { CHAPTERS, chapterMeta, getChapterById } from "./chapters";
import { PREDICT_ITEMS } from "./predictOutput";
import { FIX_BUG_ITEMS } from "./fixBug";
import { CHAPTERS as ALL_CHAPTERS } from "./chapters";

export const PRACTICE_TOPICS: { id: string; label: string }[] = [
  { id: "all", label: "All topics" },
  { id: "basics", label: "Basics" },
  { id: "types", label: "Types & variables" },
  { id: "operators", label: "Operators" },
  { id: "strings", label: "Strings" },
  { id: "logic", label: "Conditionals" },
  { id: "loops", label: "Loops" },
  { id: "collections", label: "Collections" },
  { id: "functions", label: "Functions" },
  { id: "recursion", label: "Recursion" },
  { id: "errors", label: "Errors" },
  { id: "files", label: "Files" },
  { id: "modules", label: "Modules" },
  { id: "oop", label: "OOP" },
  { id: "pythonic", label: "Pythonic" },
  { id: "regex", label: "Regex" },
  { id: "apis", label: "APIs & JSON" },
  { id: "algorithms", label: "Algorithms" },
  { id: "testing", label: "Testing" },
  { id: "tooling", label: "Tooling" },
  { id: "typing", label: "Type hints" },
  { id: "stdlib", label: "Standard library" },
  { id: "databases", label: "SQLite" },
  { id: "async", label: "Async" },
  { id: "scraping", label: "Scraping" },
  { id: "data", label: "Data analysis" },
  { id: "cli", label: "Git & CLI" },
];

/** Turn chapter coding challenges into practice challenges. */
export const PRACTICE_CHALLENGES: PracticeChallengeItem[] = CHAPTERS.flatMap(
  (ch) =>
    ch.challenges.map((c, i) => ({
      id: `ch-${ch.id}-${i}`,
      kind: "code" as const,
      chapterId: ch.id,
      topic: chapterMeta(ch.id).topics[0] ?? "basics",
      difficulty: c.difficulty,
      prompt: c.prompt,
      starterCode: c.starterCode,
      expectedOutput: c.expectedOutput,
      hints: c.hints,
    })),
);

/** Convert conceptually related topics so selecting "Async" also finds practice. */
const TOPIC_ALIASES: Record<string, string[]> = {
  basics: ["basics", "types", "operators"],
  oop: ["oop", "classes"],
  collections: ["collections", "lists", "dicts", "tuples"],
  pythonic: ["pythonic", "decorators", "generators", "comprehensions"],
  apis: ["apis", "http"],
  async: ["async", "concurrency"],
  scraping: ["scraping", "html"],
  cli: ["cli", "tooling", "git"],
};

export function topicMatches(itemTopic: string, topic: string): boolean {
  if (!topic || topic === "all") return true;
  if (itemTopic.toLowerCase() === topic) return true;
  return (TOPIC_ALIASES[topic] ?? []).includes(itemTopic.toLowerCase());
}

export const PREDICT_WITH_TOPIC: PracticeItem[] = PREDICT_ITEMS.map((p) => ({
  ...p,
  topic: p.topic || "basics",
}));

export function getPracticePool(topic: string): PracticeItem[] {
  const predict = PREDICT_ITEMS.map((p) => ({
    ...p,
    topic:
      (p.chapterId && chapterMeta(p.chapterId).topics[0]) ||
      p.topic ||
      "basics",
  }));
  const fix = FIX_BUG_ITEMS.map((f) => ({
    ...f,
    topic:
      (f.chapterId && chapterMeta(f.chapterId).topics[0]) ||
      f.topic ||
      "basics",
  }));
  const all: PracticeItem[] = [...PRACTICE_CHALLENGES, ...predict, ...fix];
  return all.filter((item) => topicMatches(item.topic, topic));
}

export interface DailyQuest {
  id: string;
  label: string;
  target: number;
  counter: "steps" | "practice" | "flashcards";
  xp: number;
  icon: string;
}

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: "study-step",
    label: "Read a theory page or view an example",
    target: 1,
    counter: "steps",
    xp: 20,
    icon: "book",
  },
  {
    id: "practice-3",
    label: "Answer 3 practice questions",
    target: 3,
    counter: "practice",
    xp: 30,
    icon: "target",
  },
  {
    id: "review-3",
    label: "Review 3 flashcards",
    target: 3,
    counter: "flashcards",
    xp: 20,
    icon: "brain",
  },
];

export function questProgress(quest: DailyQuest, state: ProgressState): number {
  return Math.min(quest.target, state.daily.counters[quest.counter] ?? 0);
}

/** Deterministic daily challenge pick based on the date key. */
export function pickDailyChallenge(
  dateKey: string,
): PracticeChallengeItem | null {
  if (PRACTICE_CHALLENGES.length === 0) return null;
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++)
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  return PRACTICE_CHALLENGES[hash % PRACTICE_CHALLENGES.length];
}

/** Adaptive pick: prefer topics where the learner has the most missed questions. */
export function pickAdaptiveItem(
  state: ProgressState,
  pool: PracticeItem[],
): PracticeItem | null {
  if (pool.length === 0) return null;
  const missedTopics = new Map<string, number>();
  for (const m of state.quizMissed) {
    const t = m.chapterId ? chapterMeta(m.chapterId).topics[0] : "basics";
    missedTopics.set(t, (missedTopics.get(t) ?? 0) + 1);
  }
  const accuracy =
    state.practiceStats.answered > 0
      ? state.practiceStats.correct / state.practiceStats.answered
      : 0.7;
  const difficultyBias = accuracy > 0.85 ? 2 : accuracy > 0.6 ? 1 : 0;
  const scored = pool.map((item) => {
    const weight = missedTopics.get(item.topic) ?? 0;
    const diff =
      item.kind === "predict"
        ? item.difficulty === "easy"
          ? 0
          : item.difficulty === "medium"
            ? 1
            : 2
        : item.difficulty === "easy"
          ? 0
          : item.difficulty === "medium"
            ? 1
            : 2;
    return {
      item,
      score: weight * 3 + (diff <= difficultyBias ? 1 : 0) + Math.random(),
    };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored[0].item;
}

export function chapterTitleOf(id: string | null): string {
  if (!id) return "Mixed practice";
  return getChapterById(id)?.title ?? id;
}

export function makeSprintSet(seed = Date.now()): PracticeItem[] {
  const pool: PracticeItem[] = [
    ...PREDICT_ITEMS.map((p) => ({
      ...p,
      topic: (p.chapterId && chapterMeta(p.chapterId).topics[0]) || "basics",
    })),
    ...FIX_BUG_ITEMS.map((f) => ({
      ...f,
      topic: (f.chapterId && chapterMeta(f.chapterId).topics[0]) || "basics",
    })),
  ];
  // Deterministic shuffle by seed so tests can call it reliably.
  const arr = [...pool];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 8);
}

export function chaptersForTopic(topic: string): Chapter[] {
  return ALL_CHAPTERS.filter((c) => chapterMeta(c.id).topics.includes(topic));
}
