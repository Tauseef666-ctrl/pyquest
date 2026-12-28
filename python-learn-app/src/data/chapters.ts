// Combined curriculum (24 core + 10 mastery chapters) and progress helpers.
import type {
  Chapter,
  ChapterMeta,
  ChapterProgress,
  Difficulty,
  ModuleId,
  ModuleInfo,
} from "./types";
import { BASE_CHAPTERS } from "./chapters-base";
import { ADVANCED_CHAPTERS_A } from "./advancedChaptersA";
import { ADVANCED_CHAPTERS_B } from "./advancedChaptersB";

export const CHAPTERS: Chapter[] = [
  ...BASE_CHAPTERS,
  ...ADVANCED_CHAPTERS_A,
  ...ADVANCED_CHAPTERS_B,
];

export const FIRST_MASTERY_INDEX = 24;
export const CORE_CHAPTER_COUNT = 24;

export const MODULES: ModuleInfo[] = [
  {
    id: "foundations",
    title: "Foundations",
    tagline: "Print, variables, operators, strings and conditionals.",
    bossId: "syntax-sentinel",
    firstChapter: 0,
    lastChapter: 4,
  },
  {
    id: "data-functions",
    title: "Data & Functions",
    tagline: "Loops, collections, functions and recursion.",
    bossId: "loop-leviathan",
    firstChapter: 5,
    lastChapter: 9,
  },
  {
    id: "errors-oop",
    title: "Errors & Objects",
    tagline: "Exceptions, files, modules and object-oriented design.",
    bossId: "object-overlord",
    firstChapter: 10,
    lastChapter: 14,
  },
  {
    id: "pythonic",
    title: "Pythonic Craft",
    tagline: "Generators, decorators, comprehensions and regex.",
    bossId: "protocol-phantom",
    firstChapter: 15,
    lastChapter: 19,
  },
  {
    id: "capstone",
    title: "Capstone",
    tagline: "APIs, algorithms, data structures and a real project.",
    bossId: "game-maker",
    firstChapter: 20,
    lastChapter: 23,
  },
  {
    id: "mastery",
    title: "Mastery Track",
    tagline: "Testing, tooling, typing, async, databases and more.",
    bossId: null,
    firstChapter: 24,
    lastChapter: 33,
  },
];

export const CHAPTER_META: Record<string, ChapterMeta> = {
  "welcome-to-terminal": {
    module: "foundations",
    topics: ["print", "comments", "input"],
    summary: "Run your first Python lines and talk to the terminal.",
  },
  "variables-data-types": {
    module: "foundations",
    topics: ["variables", "types", "casting"],
    summary: "Store values in named boxes and convert between types.",
  },
  "all-operators": {
    module: "foundations",
    topics: ["arithmetic", "comparison", "logic"],
    summary: "Arithmetic, comparison and boolean operators.",
  },
  "strings-text-manipulation": {
    module: "foundations",
    topics: ["strings", "f-strings", "slicing"],
    summary: "Slice, join, format and inspect text.",
  },
  conditionals: {
    module: "foundations",
    topics: ["if", "elif", "match"],
    summary: "Make decisions in code with branches.",
  },
  loops: {
    module: "data-functions",
    topics: ["for", "while", "break"],
    summary: "Repeat work with for and while loops.",
  },
  lists: {
    module: "data-functions",
    topics: ["lists", "sorting", "slicing"],
    summary: "Ordered, mutable collections of values.",
  },
  "tuples-sets": {
    module: "data-functions",
    topics: ["tuples", "sets", "unpacking"],
    summary: "Immutable tuples and unique sets.",
  },
  dictionaries: {
    module: "data-functions",
    topics: ["dict", "keys", "grouping"],
    summary: "Key-value maps for structured lookups.",
  },
  functions: {
    module: "data-functions",
    topics: ["def", "args", "scope"],
    summary: "Package logic into reusable, named blocks.",
  },
  recursion: {
    module: "data-functions",
    topics: ["recursion", "base case", "memo"],
    summary: "Functions that call themselves to solve smaller problems.",
  },
  "error-handling": {
    module: "errors-oop",
    topics: ["try", "except", "raise"],
    summary: "Catch, raise and design around failures.",
  },
  "file-handling": {
    module: "errors-oop",
    topics: ["open", "pathlib", "with"],
    summary: "Read and write files safely with context managers.",
  },
  "modules-packages": {
    module: "errors-oop",
    topics: ["import", "stdlib", "packages"],
    summary: "Organise and reuse code across files and libraries.",
  },
  "oop-i": {
    module: "errors-oop",
    topics: ["class", "self", "attributes"],
    summary: "Model real things with classes and objects.",
  },
  "oop-ii": {
    module: "errors-oop",
    topics: ["inheritance", "dunder", "composition"],
    summary: "Inheritance, special methods and composition.",
  },
  "iterators-generators": {
    module: "pythonic",
    topics: ["iter", "yield", "lazy"],
    summary: "Produce values lazily with generators.",
  },
  "decorators-closures": {
    module: "pythonic",
    topics: ["closures", "decorators", "wraps"],
    summary: "Wrap functions and capture state.",
  },
  "comprehensions-deep-dive": {
    module: "pythonic",
    topics: ["comprehensions", "filtering", "nested"],
    summary: "Express transforms and filters in one line.",
  },
  "regular-expressions": {
    module: "pythonic",
    topics: ["regex", "groups", "findall"],
    summary: "Match, extract and replace text patterns.",
  },
  "working-with-apis-json": {
    module: "capstone",
    topics: ["json", "http", "errors"],
    summary: "Consume and shape JSON data from APIs.",
  },
  "algorithmic-thinking": {
    module: "capstone",
    topics: ["big-o", "search", "sorting"],
    summary: "Break problems down and reason about cost.",
  },
  "data-structures": {
    module: "capstone",
    topics: ["stack", "queue", "hash map"],
    summary: "Pick the right structure for the job.",
  },
  "mini-projects-capstone": {
    module: "capstone",
    topics: ["projects", "testing", "polish"],
    summary: "Plan and build complete Python programs.",
  },
  "testing-debugging": {
    module: "mastery",
    topics: ["unittest", "assert", "pdb"],
    summary: "Prove your code works and hunt down bugs.",
  },
  "project-structure": {
    module: "mastery",
    topics: ["venv", "pip", "layout"],
    summary: "Grow scripts into maintainable projects.",
  },
  "type-hints": {
    module: "mastery",
    topics: ["typing", "dataclasses", "protocols"],
    summary: "Annotate and model data with modern typing.",
  },
  "standard-library": {
    module: "mastery",
    topics: ["collections", "itertools", "pathlib"],
    summary: "Tour the batteries included with Python.",
  },
  "sqlite-databases": {
    module: "mastery",
    topics: ["sqlite", "sql", "joins"],
    summary: "Persist structured data with SQLite.",
  },
  "async-concurrency": {
    module: "mastery",
    topics: ["asyncio", "await", "threads"],
    summary: "Write concurrent I/O code with asyncio.",
  },
  "web-scraping": {
    module: "mastery",
    topics: ["html.parser", "urllib", "ethics"],
    summary: "Fetch and parse HTML responsibly.",
  },
  "apis-json-stdlib": {
    module: "mastery",
    topics: ["urllib", "json", "validation"],
    summary: "Build robust, offline-friendly API clients.",
  },
  "data-analysis": {
    module: "mastery",
    topics: ["csv", "statistics", "reports"],
    summary: "Read CSV, compute stats and present findings.",
  },
  "git-cli": {
    module: "mastery",
    topics: ["git", "argparse", "shlex"],
    summary: "Ship code with git and build real CLI tools.",
  },
};

export function chapterMeta(id: string): ChapterMeta {
  return CHAPTER_META[id] ?? { module: "foundations", topics: [], summary: "" };
}

export function getModule(id: ModuleId): ModuleInfo {
  return MODULES.find((m) => m.id === id) ?? MODULES[0];
}

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getChapterByIndex(index: number): Chapter | undefined {
  return CHAPTERS[index];
}

export function getModuleChapters(moduleId: ModuleId): Chapter[] {
  const mod = getModule(moduleId);
  return CHAPTERS.filter(
    (c) => c.index >= mod.firstChapter && c.index <= mod.lastChapter,
  );
}

// Level curve: each level needs 500 * level XP, cumulative 250 * L * (L + 1).
export function xpForLevel(level: number): number {
  return 250 * level * (level - 1);
}

export function getLevelFromXP(xp: number): number {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  return level;
}

export interface LevelProgress {
  level: number;
  title: string;
  current: number;
  needed: number;
  percent: number;
  nextXP: number;
  intoLevel: number;
}

const LEVEL_TITLES = [
  "Curious Newcomer",
  "Syntax Scout",
  "Loop Ranger",
  "Data Wrangler",
  "Function Smith",
  "Object Architect",
  "Pythonic Adept",
  "Regex Hunter",
  "Systems Builder",
  "Master Questor",
];

export function levelTitle(level: number): string {
  if (level <= LEVEL_TITLES.length) return LEVEL_TITLES[level - 1];
  return "Legend of PyQuest";
}

export function getLevelProgress(totalXP: number): LevelProgress {
  const xp = Math.max(0, Math.floor(totalXP));
  const level = getLevelFromXP(xp);
  const base = xpForLevel(level);
  const nextXP = xpForLevel(level + 1);
  const needed = nextXP - base;
  const current = xp - base;
  return {
    level,
    title: levelTitle(level),
    current,
    needed,
    percent: Math.min(100, Math.round((current / needed) * 100)),
    nextXP,
    intoLevel: current,
  };
}

export function emptyChapterProgress(): ChapterProgress {
  return {
    theoryRead: [],
    examplesViewed: [],
    challengesDone: [],
    quizBest: 0,
    quizPassed: false,
    funTaskDone: false,
    recapRead: false,
    xpEarned: 0,
  };
}

export function normalizeChapterProgress(
  cp?: Partial<ChapterProgress>,
): ChapterProgress {
  return {
    ...emptyChapterProgress(),
    ...cp,
    theoryRead: cp?.theoryRead ?? [],
    examplesViewed: cp?.examplesViewed ?? [],
    challengesDone: cp?.challengesDone ?? [],
  };
}

export function isChapterComplete(cp?: ChapterProgress): boolean {
  if (!cp) return false;
  return (
    cp.theoryRead.length > 0 &&
    cp.challengesDone.length > 0 &&
    cp.quizPassed &&
    cp.funTaskDone
  );
}

export interface ChapterChecklist {
  theory: boolean;
  examples: boolean;
  challenges: boolean;
  quiz: boolean;
  funTask: boolean;
  recap: boolean;
  percent: number;
  complete: boolean;
}

export function chapterChecklist(
  chapter: Chapter,
  cp?: ChapterProgress,
): ChapterChecklist {
  const p = normalizeChapterProgress(cp);
  const theoryTotal = Math.max(1, chapter.theory.length);
  const theory = p.theoryRead.length >= theoryTotal || p.recapRead;
  const examples = p.examplesViewed.length >= chapter.examples.length;
  const challenges = p.challengesDone.length > 0;
  const quiz = p.quizPassed;
  const funTask = p.funTaskDone;
  const recap = p.recapRead;
  const steps = [theory, examples, challenges, quiz, funTask, recap];
  const done = steps.filter(Boolean).length;
  return {
    theory,
    examples,
    challenges,
    quiz,
    funTask,
    recap,
    percent: Math.round((done / steps.length) * 100),
    complete: isChapterComplete(p),
  };
}

/** A chapter unlocks when it is within the first 24, or every earlier chapter is complete. */
export function isChapterUnlocked(
  index: number,
  progress: { chapters: Record<string, ChapterProgress> },
): boolean {
  if (index < FIRST_MASTERY_INDEX) return true;
  for (let i = 0; i < index; i++) {
    if (
      !isChapterComplete(
        normalizeChapterProgress(progress.chapters[CHAPTERS[i].id]),
      )
    )
      return false;
  }
  return true;
}

export function getCourseProgress(progress: {
  chapters: Record<string, ChapterProgress>;
}): number {
  const done = CHAPTERS.filter((c) =>
    isChapterComplete(progress.chapters[c.id]),
  ).length;
  return Math.round((done / CHAPTERS.length) * 100);
}

export function nextIncompleteChapter(progress: {
  chapters: Record<string, ChapterProgress>;
}): Chapter {
  return (
    CHAPTERS.find(
      (c) =>
        !isChapterComplete(normalizeChapterProgress(progress.chapters[c.id])),
    ) ?? CHAPTERS[CHAPTERS.length - 1]
  );
}

export function quizPassScore(total: number): number {
  return Math.ceil(total * 0.6);
}

export function difficultyXP(d: Difficulty): number {
  return d === "easy" ? 10 : d === "medium" ? 20 : 30;
}

export function searchChapters(query: string): Chapter[] {
  const q = query.trim().toLowerCase();
  if (!q) return CHAPTERS;
  const terms = q.split(/\s+/).filter(Boolean);
  return CHAPTERS.filter((ch) => {
    const meta = chapterMeta(ch.id);
    const haystack = [
      ch.title,
      ch.id,
      meta.summary,
      ...meta.topics,
      ...ch.theory.flatMap((t) => [t.title, t.content]),
      ...ch.examples.map((e) => `${e.title} ${e.description}`),
      ...ch.challenges.map((c) => c.prompt),
      ...ch.quiz.map((qz) => qz.question),
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

export function chapterSearchSnippet(chapter: Chapter, query: string): string {
  const q = query.trim().toLowerCase();
  const meta = chapterMeta(chapter.id);
  if (!q) return meta.summary || chapter.theory[0]?.content.slice(0, 120) || "";
  const sources: { label: string; text: string }[] = [
    { label: "Summary", text: meta.summary },
    ...chapter.theory.map((t) => ({ label: t.title, text: t.content })),
    ...chapter.challenges.map((c, i) => ({
      label: `Challenge ${i + 1}`,
      text: c.prompt,
    })),
  ];
  const hit = sources.find((s) => s.text.toLowerCase().includes(q));
  if (!hit) return meta.summary;
  const idx = hit.text.toLowerCase().indexOf(q);
  const start = Math.max(0, idx - 50);
  const end = Math.min(hit.text.length, idx + q.length + 90);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < hit.text.length ? "…" : "";
  return `${prefix}${hit.text.slice(start, end)}${suffix}`;
}
