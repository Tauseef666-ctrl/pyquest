import { describe, expect, it } from "vitest";
import {
  CHAPTERS,
  CORE_CHAPTER_COUNT,
  FIRST_MASTERY_INDEX,
  MODULES,
  chapterChecklist,
  emptyChapterProgress,
  getCourseProgress,
  getLevelFromXP,
  getLevelProgress,
  isChapterComplete,
  isChapterUnlocked,
  nextIncompleteChapter,
  quizPassScore,
  searchChapters,
  xpForLevel,
} from "../chapters";
import { BOSSES, isBossUnlocked } from "../bosses";
import { BADGE_CATALOG } from "../achievements";
import { FLASHCARDS } from "../flashcards";
import { GLOSSARY } from "../glossary";
import { THEMES, contrastForeground, getTheme } from "../themes";

describe("chapter content", () => {
  it("has 34 chapters with unique ids and sequential indexes", () => {
    expect(CHAPTERS).toHaveLength(34);
    expect(new Set(CHAPTERS.map((c) => c.id)).size).toBe(34);
    CHAPTERS.forEach((c, i) => expect(c.index).toBe(i));
  });

  it("gives every chapter complete, well-formed learning material", () => {
    for (const ch of CHAPTERS) {
      expect(ch.title.length, ch.id).toBeGreaterThan(2);
      expect(ch.xpReward, ch.id).toBeGreaterThan(0);
      expect(ch.theory.length, ch.id).toBeGreaterThanOrEqual(3);
      for (const t of ch.theory) {
        expect(t.title.trim(), ch.id).toBeTruthy();
        expect(t.content.trim(), ch.id).toBeTruthy();
      }
      expect(ch.examples.length, ch.id).toBeGreaterThanOrEqual(1);
      for (const ex of ch.examples) {
        expect(ex.code.trim(), ch.id).toBeTruthy();
        expect(ex.description.trim(), ch.id).toBeTruthy();
        expect(typeof ex.output, ch.id).toBe("string");
      }
      expect(ch.challenges.length, ch.id).toBeGreaterThanOrEqual(1);
      for (const c of ch.challenges) {
        expect(c.prompt.trim(), ch.id).toBeTruthy();
        expect(c.starterCode.trim(), ch.id).toBeTruthy();
        expect(c.expectedOutput.trim(), ch.id).toBeTruthy();
        expect(c.hints.length, ch.id).toBeGreaterThan(0);
        expect(["easy", "medium", "hard"], ch.id).toContain(c.difficulty);
      }
      expect(ch.funTask.title.trim(), ch.id).toBeTruthy();
      expect(ch.funTask.starterCode.trim(), ch.id).toBeTruthy();
      expect(ch.funTask.instructions.length, ch.id).toBeGreaterThan(0);
    }
  });

  it("validates every quiz question has a resolvable answer and explanation", () => {
    for (const ch of CHAPTERS) {
      expect(ch.quiz.length, ch.id).toBeGreaterThanOrEqual(3);
      for (const q of ch.quiz) {
        const label = `${ch.id}: ${q.question}`;
        expect(
          ["mcq", "fill-blank", "code-output", "spot-bug"],
          label,
        ).toContain(q.type);
        expect(q.question.trim(), label).toBeTruthy();
        expect(q.answer.trim(), label).toBeTruthy();
        expect(q.explanation.trim(), label).toBeTruthy();
        if (q.type === "mcq") {
          expect(q.options?.length, label).toBeGreaterThanOrEqual(2);
          expect(q.options, label).toContain(q.answer);
        }
        if (q.options) expect(q.options, label).toContain(q.answer);
      }
    }
  });

  it("maps every chapter to a module and topic metadata", () => {
    for (const ch of CHAPTERS) {
      expect(searchChapters(ch.title).length, ch.id).toBeGreaterThan(0);
    }
    for (const m of MODULES) {
      expect(m.firstChapter).toBeLessThanOrEqual(m.lastChapter);
      expect(CHAPTERS[m.firstChapter].index).toBe(m.firstChapter);
    }
  });

  it("keeps mastery chapters locked until the core 24 are complete", () => {
    const empty = { chapters: {} };
    expect(isChapterUnlocked(0, empty)).toBe(true);
    expect(isChapterUnlocked(FIRST_MASTERY_INDEX - 1, empty)).toBe(true);
    expect(isChapterUnlocked(FIRST_MASTERY_INDEX, empty)).toBe(false);

    const chapters: Record<
      string,
      ReturnType<typeof emptyChapterProgress>
    > = {};
    for (const ch of CHAPTERS.slice(0, CORE_CHAPTER_COUNT)) {
      chapters[ch.id] = {
        ...emptyChapterProgress(),
        theoryRead: [0],
        challengesDone: ["0"],
        quizPassed: true,
        funTaskDone: true,
      };
    }
    expect(isChapterUnlocked(FIRST_MASTERY_INDEX, { chapters })).toBe(true);
    expect(isChapterUnlocked(FIRST_MASTERY_INDEX + 1, { chapters })).toBe(
      false,
    );
    expect(getCourseProgress({ chapters })).toBe(Math.round((24 / 34) * 100));
  });
});

describe("bosses", () => {
  it("defines five bosses after every chapter block plus the Game Maker finale", () => {
    expect(BOSSES).toHaveLength(5);
    expect(BOSSES.map((b) => b.order)).toEqual([1, 2, 3, 4, 5]);
    expect(BOSSES[4].id).toBe("game-maker");
    expect(BOSSES[4].stages[BOSSES[4].stages.length - 1]?.kind).toBe("project");
    for (const boss of BOSSES) {
      expect(boss.stages.length, boss.id).toBeGreaterThanOrEqual(3);
      expect(new Set(boss.stages.map((s) => s.id)).size, boss.id).toBe(
        boss.stages.length,
      );
      expect(boss.rewardXP, boss.id).toBeGreaterThanOrEqual(300);
      for (const stage of boss.stages) {
        expect(stage.brief.trim(), stage.id).toBeTruthy();
        expect(stage.hints.length, stage.id).toBeGreaterThan(0);
        if (stage.kind === "code") {
          expect(stage.starterCode.trim(), stage.id).toBeTruthy();
          expect(stage.expectedOutput?.trim(), stage.id).toBeTruthy();
        }
      }
      const badgeIds = BADGE_CATALOG.map((b) => b.id);
      expect(badgeIds, boss.id).toContain(boss.badgeId);
    }
  });

  it("ties boss unlock to completion of its preceding chapter block", () => {
    const boss = BOSSES[0];
    expect(boss.requiresChapters).toEqual(
      CHAPTERS.slice(0, 5).map((c) => c.id),
    );
    expect(isBossUnlocked(boss, { chapters: {} })).toBe(false);

    const chapters: Record<
      string,
      ReturnType<typeof emptyChapterProgress>
    > = {};
    for (const id of boss.requiresChapters) {
      chapters[id] = {
        ...emptyChapterProgress(),
        theoryRead: [0],
        challengesDone: ["0"],
        quizPassed: true,
        funTaskDone: true,
      };
    }
    expect(isBossUnlocked(boss, { chapters })).toBe(true);
    expect(isBossUnlocked(BOSSES[1], { chapters })).toBe(false);
  });
});

describe("study content", () => {
  it("has unique flashcards and glossary entries tied to real chapters", () => {
    const ids = new Set(CHAPTERS.map((c) => c.id));
    expect(FLASHCARDS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(FLASHCARDS.map((f) => f.id)).size).toBe(FLASHCARDS.length);
    for (const f of FLASHCARDS) {
      expect(ids.has(f.chapterId), f.id).toBe(true);
      expect(f.front.trim() && f.back.trim(), f.id).toBeTruthy();
    }
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(30);
    for (const g of GLOSSARY) {
      expect(ids.has(g.chapterId), g.term).toBe(true);
      expect(g.definition.trim(), g.term).toBeTruthy();
    }
  });

  it("keeps every theme readable with accent-aware foregrounds", () => {
    expect(THEMES.length).toBeGreaterThanOrEqual(5);
    for (const t of THEMES) {
      for (const color of [t.accent, t.accent2, t.bg, t.surface]) {
        expect(color, t.id).toMatch(/^#[0-9a-f]{6}$/i);
      }
      expect(contrastForeground(t.accent), t.id).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(getTheme("missing-theme").id).toBe(THEMES[0].id);
  });
});

describe("progress helpers", () => {
  it("computes levels from the cumulative XP curve", () => {
    expect(xpForLevel(1)).toBe(0);
    expect(xpForLevel(2)).toBe(500);
    expect(xpForLevel(3)).toBe(1500);
    expect(getLevelFromXP(0)).toBe(1);
    expect(getLevelFromXP(499)).toBe(1);
    expect(getLevelFromXP(500)).toBe(2);
    expect(getLevelFromXP(1500)).toBe(3);
    const progress = getLevelProgress(750);
    expect(progress.level).toBe(2);
    expect(progress.current).toBe(250);
    expect(progress.needed).toBe(1000);
    expect(progress.percent).toBe(25);
    expect(getLevelProgress(-50).level).toBe(1);
  });

  it("requires theory, one challenge, quiz pass and fun task for completion", () => {
    const cp = emptyChapterProgress();
    expect(isChapterComplete(cp)).toBe(false);
    expect(quizPassScore(8)).toBe(5);
    expect(quizPassScore(3)).toBe(2);
    const done = {
      ...cp,
      theoryRead: [0],
      challengesDone: ["0"],
      quizPassed: true,
      funTaskDone: true,
    };
    expect(isChapterComplete(done)).toBe(true);
    expect(isChapterComplete({ ...done, quizPassed: false })).toBe(false);
    expect(isChapterComplete({ ...done, challengesDone: [] })).toBe(false);

    const ch = CHAPTERS[0];
    expect(chapterChecklist(ch, done).complete).toBe(true);
    expect(chapterChecklist(ch, done).percent).toBeLessThan(100);
    expect(nextIncompleteChapter({ chapters: {} }).id).toBe(ch.id);
    expect(nextIncompleteChapter({ chapters: { [ch.id]: done } }).id).toBe(
      CHAPTERS[1].id,
    );
  });

  it("supports multi-term full-text search across chapters", () => {
    expect(searchChapters("").length).toBe(CHAPTERS.length);
    const hits = searchChapters("decorators");
    expect(hits.length).toBeGreaterThan(0);
    expect(searchChapters("zzzznotatopic")).toHaveLength(0);
  });
});
