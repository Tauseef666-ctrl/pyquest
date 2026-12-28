// Shared domain types for PyQuest content, progress and practice.

export type Difficulty = "easy" | "medium" | "hard";

export interface TheoryPage {
  title: string;
  content: string;
  codeExample?: string;
}

export interface Example {
  title: string;
  description: string;
  code: string;
  output: string;
}

export interface Challenge {
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
  difficulty: Difficulty;
}

export interface QuizQuestion {
  type: "mcq" | "fill-blank" | "code-output" | "spot-bug";
  question: string;
  code?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FunTask {
  title: string;
  description: string;
  instructions: string[];
  starterCode: string;
  expectedBehavior: string;
  hint: string;
}

export interface Chapter {
  id: string;
  index: number;
  title: string;
  theory: TheoryPage[];
  examples: Example[];
  challenges: Challenge[];
  quiz: QuizQuestion[];
  funTask: FunTask;
  xpReward: number;
  isBossCheckpoint?: boolean;
}

export type ModuleId =
  | "foundations"
  | "data-functions"
  | "errors-oop"
  | "pythonic"
  | "capstone"
  | "mastery";

export interface ModuleInfo {
  id: ModuleId;
  title: string;
  tagline: string;
  bossId: string | null;
  firstChapter: number;
  lastChapter: number;
}

export interface ChapterMeta {
  module: ModuleId;
  topics: string[];
  summary: string;
}

export interface ChapterProgress {
  theoryRead: number[];
  examplesViewed: number[];
  challengesDone: string[];
  quizBest: number;
  quizPassed: boolean;
  funTaskDone: boolean;
  recapRead: boolean;
  xpEarned: number;
}

export interface BossStage {
  id: string;
  title: string;
  brief: string;
  kind: "code" | "project";
  starterCode: string;
  expectedOutput?: string;
  hints: string[];
  xp: number;
}

export interface Boss {
  id: string;
  order: number;
  name: string;
  epithet: string;
  moduleId: ModuleId;
  brief: string;
  lore: string;
  requiresChapters: string[];
  stages: BossStage[];
  rewardXP: number;
  badgeId: string;
  icon: string;
}

export interface BossProgress {
  defeated: boolean;
  bestStage: number;
  attempts: number;
  defeatedAt: string | null;
  stagesDone: string[];
  projectCode?: string;
  template?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  chapterId: string;
  topic: string;
}

export interface Flashcard {
  id: string;
  chapterId: string;
  topic: string;
  front: string;
  back: string;
}

export interface FlashcardProgress {
  due: string;
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
}

export interface Note {
  id: string;
  chapterId: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export type BookmarkSection =
  "theory" | "example" | "challenge" | "quiz" | "funTask";

export interface Bookmark {
  id: string;
  chapterId: string;
  section: BookmarkSection;
  index: number;
  title: string;
  createdAt: string;
}

export interface MissedQuestion {
  id: string;
  chapterId: string | null;
  question: string;
  code?: string;
  options?: string[];
  answer: string;
  explanation: string;
  chosen?: string;
  addedAt: string;
}

export type PracticeSource = "quiz" | "predict" | "fixbug";

export interface PracticeChallengeItem {
  id: string;
  kind: "code";
  chapterId: string;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
}

export interface PredictItem {
  id: string;
  kind: "predict";
  chapterId: string | null;
  topic: string;
  difficulty: Difficulty;
  code: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface FixBugItem {
  id: string;
  kind: "fixbug";
  chapterId: string | null;
  topic: string;
  difficulty: Difficulty;
  title: string;
  prompt: string;
  buggyCode: string;
  expectedOutput: string;
  hint: string;
  explanation: string;
}

export type PracticeItem = PracticeChallengeItem | PredictItem | FixBugItem;

export interface SprintRecord {
  date: string;
  correct: number;
  total: number;
}

export interface DailyState {
  date: string;
  questsDone: string[];
  counters: {
    steps: number;
    practice: number;
    flashcards: number;
  };
}

export interface CertificateRecord {
  id: string;
  type: "core" | "mastery" | "bosses";
  name: string;
  date: string;
  xp: number;
}

export interface Snippet {
  id: string;
  title: string;
  code: string;
  stdin: string;
  createdAt: number;
  updatedAt: number;
}

export interface RunHistoryEntry {
  id: string;
  title: string;
  code: string;
  stdin: string;
  output: string;
  error: string | null;
  durationMs: number;
  at: number;
}

export interface ProgressState {
  currentChapter: string;
  completedChapters: string[];
  chapters: Record<string, ChapterProgress>;
  totalXP: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  xpHistory: Record<string, number>;
  badges: string[];
  lastResults: (0 | 1)[];
  bosses: Record<string, BossProgress>;
  quizMissed: MissedQuestion[];
  notes: Note[];
  bookmarks: Bookmark[];
  flashcards: Record<string, FlashcardProgress>;
  daily: DailyState;
  weeklyRewardWeek: string | null;
  certificates: CertificateRecord[];
  dailyChallenge: { date: string; done: boolean; itemId: string | null };
  sprint: { date: string; bestCorrect: number; bestTotal: number } | null;
  practiceStats: { answered: number; correct: number };
}

export interface SettingsState {
  freeRoam: boolean;
  fontSize: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  activeTheme: string;
  reminderEnabled: boolean;
  reminderTime: string;
  weeklyGoalXP: number;
  profileName: string;
}

export interface AppState {
  version: 2;
  progress: ProgressState;
  settings: SettingsState;
  snippets: Snippet[];
  activeSnippetId: string | null;
  history: RunHistoryEntry[];
}

export interface XPNotice {
  id: number;
  amount: number;
  label: string;
  levelUp: boolean;
  level: number;
}
