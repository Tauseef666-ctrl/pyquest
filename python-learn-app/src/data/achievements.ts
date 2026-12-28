// Achievements & badges. Some unlock from progress thresholds, others from events.
import type { ChapterProgress, ProgressState } from "./types";
import {
  CHAPTERS,
  isChapterComplete,
  normalizeChapterProgress,
} from "./chapters";
import { BOSSES } from "./bosses";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "bronze" | "silver" | "gold" | "boss";
  /** Return true when the achievement should be unlocked. */
  check: (p: ProgressState) => boolean;
}

function completedCount(p: ProgressState): number {
  return CHAPTERS.filter((c) =>
    isChapterComplete(normalizeChapterProgress(p.chapters[c.id])),
  ).length;
}

function quizTotal(p: ProgressState): number {
  return Object.values(p.chapters).reduce(
    (sum, cp: ChapterProgress) => sum + (cp.quizPassed ? 1 : 0),
    0,
  );
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Read your first theory page.",
    icon: "book",
    tier: "bronze",
    check: (p) =>
      Object.values(p.chapters).some((c) => (c?.theoryRead?.length ?? 0) > 0),
  },
  {
    id: "first-code",
    name: "Hello, Coder",
    description: "Complete your first coding challenge.",
    icon: "code",
    tier: "bronze",
    check: (p) =>
      Object.values(p.chapters).some(
        (c) => (c?.challengesDone?.length ?? 0) > 0,
      ),
  },
  {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Pass 5 chapter quizzes.",
    icon: "target",
    tier: "silver",
    check: (p) => quizTotal(p) >= 5,
  },
  {
    id: "chapter-one",
    name: "Chapter Champion",
    description: "Complete your first full chapter.",
    icon: "check",
    tier: "bronze",
    check: (p) => completedCount(p) >= 1,
  },
  {
    id: "five-chapters",
    name: "Momentum",
    description: "Complete 5 chapters.",
    icon: "flame",
    tier: "silver",
    check: (p) => completedCount(p) >= 5,
  },
  {
    id: "ten-chapters",
    name: "Halfway Hero",
    description: "Complete 10 chapters.",
    icon: "bolt",
    tier: "silver",
    check: (p) => completedCount(p) >= 10,
  },
  {
    id: "core-graduate",
    name: "Core Graduate",
    description: "Complete all 24 core chapters.",
    icon: "trophy",
    tier: "gold",
    check: (p) =>
      CHAPTERS.slice(0, 24).every((c) =>
        isChapterComplete(normalizeChapterProgress(p.chapters[c.id])),
      ),
  },
  {
    id: "mastery-complete",
    name: "Mastery Unlocked",
    description: "Complete all 10 mastery chapters.",
    icon: "star",
    tier: "gold",
    check: (p) =>
      CHAPTERS.slice(24).every((c) =>
        isChapterComplete(normalizeChapterProgress(p.chapters[c.id])),
      ),
  },
  {
    id: "xp-1000",
    name: "Rising Star",
    description: "Earn 1,000 total XP.",
    icon: "zap",
    tier: "bronze",
    check: (p) => p.totalXP >= 1000,
  },
  {
    id: "xp-5000",
    name: "Quest Veteran",
    description: "Earn 5,000 total XP.",
    icon: "zap",
    tier: "silver",
    check: (p) => p.totalXP >= 5000,
  },
  {
    id: "xp-12000",
    name: "Python Legend",
    description: "Earn 12,000 total XP.",
    icon: "zap",
    tier: "gold",
    check: (p) => p.totalXP >= 12000,
  },
  {
    id: "streak-3",
    name: "Warming Up",
    description: "Reach a 3-day streak.",
    icon: "flame",
    tier: "bronze",
    check: (p) => p.longestStreak >= 3,
  },
  {
    id: "streak-7",
    name: "Week Warrior",
    description: "Reach a 7-day streak.",
    icon: "flame",
    tier: "silver",
    check: (p) => p.longestStreak >= 7,
  },
  {
    id: "streak-30",
    name: "Unstoppable",
    description: "Reach a 30-day streak.",
    icon: "flame",
    tier: "gold",
    check: (p) => p.longestStreak >= 30,
  },
  {
    id: "boss-first",
    name: "Boss Slayer",
    description: "Defeat your first boss.",
    icon: "shield",
    tier: "boss",
    check: (p) => Object.values(p.bosses).some((b) => b?.defeated),
  },
  {
    id: "boss-all",
    name: "Arena Conqueror",
    description: "Defeat all five bosses.",
    icon: "trophy",
    tier: "boss",
    check: (p) => BOSSES.every((b) => p.bosses[b.id]?.defeated),
  },
  {
    id: "flashcard-10",
    name: "Memory Keeper",
    description: "Review 10 flashcards.",
    icon: "brain",
    tier: "bronze",
    check: (p) =>
      Object.values(p.flashcards).reduce((s, f) => s + (f?.reps ?? 0), 0) >= 10,
  },
  {
    id: "note-taker",
    name: "Note Taker",
    description: "Write your first note.",
    icon: "text",
    tier: "bronze",
    check: (p) => p.notes.length >= 1,
  },
  {
    id: "bookmark-5",
    name: "Trail Marker",
    description: "Save 5 bookmarks.",
    icon: "star",
    tier: "bronze",
    check: (p) => p.bookmarks.length >= 5,
  },
  {
    id: "daily-1",
    name: "Daily Grind",
    description: "Finish your first daily challenge.",
    icon: "calendar",
    tier: "bronze",
    check: (p) => p.dailyChallenge.done,
  },
  {
    id: "sprint-perfect",
    name: "Quick Thinker",
    description: "Score a perfect timed sprint (5/5 or better).",
    icon: "clock",
    tier: "silver",
    check: (p) =>
      p.sprint
        ? p.sprint.bestCorrect >= 5 &&
          p.sprint.bestCorrect >= p.sprint.bestTotal &&
          p.sprint.bestTotal > 0
        : false,
  },
];

export const ACHIEVEMENT_MAP: Record<string, Achievement> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a]),
);

// Boss badges are computed from BOSSES as well, so they show up in the badge grid.
export function badgeCatalog(): {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: Achievement["tier"];
}[] {
  return [
    ...ACHIEVEMENTS.map(({ id, name, description, icon, tier }) => ({
      id,
      name,
      description,
      icon,
      tier,
    })),
    ...BOSSES.map((b) => ({
      id: b.badgeId,
      name: `${b.name} Slayer`,
      description: `Defeat ${b.name} in the boss arena.`,
      icon: b.icon,
      tier: "boss" as const,
    })),
  ];
}

export const BADGE_CATALOG = badgeCatalog();

/** Calculate which achievement ids are satisfied by the given progress. */
export function earnedAchievements(p: ProgressState): string[] {
  return ACHIEVEMENTS.filter((a) => {
    try {
      return a.check(p);
    } catch {
      return false;
    }
  }).map((a) => a.id);
}

export function xpMilestoneAchievements(
  p: ProgressState,
  totalXP: number,
): string[] {
  return ACHIEVEMENTS.filter((a) => a.check({ ...p, totalXP })).map(
    (a) => a.id,
  );
}
