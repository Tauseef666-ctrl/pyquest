import { beforeEach, describe, expect, it } from "vitest";
import { useAppStore, weekXP } from "../appStore";
import { useUiStore } from "../uiStore";
import {
  defaultAppState,
  migrateLegacy,
  normalizeAppState,
  parseBackup,
  serializeBackup,
} from "../../utils/backup";
import { CHAPTERS, getChapterById, quizPassScore } from "../../data/chapters";
import { BOSSES } from "../../data/bosses";
import { addDays, getDateKey } from "../../utils/date";
import { FLASHCARDS } from "../../data/flashcards";

const chapter = CHAPTERS[0];
const progressOf = () => useAppStore.getState().progress;

function fresh() {
  useAppStore.setState(defaultAppState());
  useUiStore.getState().clear();
}

function completeChapter(id: string) {
  const ch = getChapterById(id)!;
  const s = useAppStore.getState();
  s.markTheoryRead(id, 0);
  s.completeChallenge(id, 0);
  s.submitQuiz(id, quizPassScore(ch.quiz.length), ch.quiz.length, []);
  s.completeFunTask(id);
}

beforeEach(fresh);

describe("XP, streaks and daily quests", () => {
  it("awards XP once per unique action and tracks today's history", () => {
    const today = getDateKey();
    useAppStore.getState().markTheoryRead(chapter.id, 0);
    useAppStore.getState().markTheoryRead(chapter.id, 0);
    // 5 XP for the page plus the 20 XP "study step" daily quest it completes.
    expect(progressOf().totalXP).toBe(25);
    expect(progressOf().chapters[chapter.id].theoryRead).toEqual([0]);
    expect(progressOf().xpHistory[today]).toBe(25);
    expect(progressOf().daily.questsDone).toEqual(["study-step"]);
    expect(progressOf().streak).toBe(1);
  });

  it("completes a chapter and pays its reward exactly once", () => {
    completeChapter(chapter.id);
    const p = progressOf();
    expect(p.completedChapters).toContain(chapter.id);
    expect(getChapterById(chapter.id)!.isBossCheckpoint).toBeUndefined();
    const expected =
      5 + // theory page
      10 + // easy challenge
      40 + // quiz pass
      25 + // fun task
      50 + // daily quests: study step (20) + 3 practice questions (30)
      chapter.xpReward;
    expect(p.totalXP).toBe(expected);

    // Re-completing nothing extra should not pay the chapter reward again.
    useAppStore.getState().completeFunTask(chapter.id);
    useAppStore.getState().submitQuiz(chapter.id, 8, 8, []);
    expect(progressOf().totalXP).toBe(expected);
  });

  it("records quiz failures as missed questions and passes only at the threshold", () => {
    const ch = CHAPTERS[1];
    const passMark = quizPassScore(ch.quiz.length);
    const fail = useAppStore
      .getState()
      .submitQuiz(ch.id, passMark - 1, ch.quiz.length, [
        {
          id: `quiz:${ch.id}:0`,
          chapterId: ch.id,
          question: "q",
          answer: "a",
          explanation: "e",
          addedAt: new Date().toISOString(),
        },
      ]);
    expect(fail).toEqual({ passed: false, newlyPassed: false });
    expect(progressOf().quizMissed).toHaveLength(1);
    expect(progressOf().chapters[ch.id].quizPassed).toBe(false);

    const pass = useAppStore
      .getState()
      .submitQuiz(ch.id, passMark, ch.quiz.length, []);
    expect(pass).toEqual({ passed: true, newlyPassed: true });
    expect(progressOf().chapters[ch.id].quizBest).toBe(passMark);
    const xpAfterPass = progressOf().totalXP;
    const again = useAppStore
      .getState()
      .submitQuiz(ch.id, ch.quiz.length, ch.quiz.length, []);
    expect(again).toEqual({ passed: true, newlyPassed: false });
    expect(progressOf().totalXP).toBe(xpAfterPass);
  });
});

describe("practice and daily systems", () => {
  it("awards daily challenge XP once per day", () => {
    expect(useAppStore.getState().completeDailyChallenge(false)).toEqual({
      awarded: false,
    });
    expect(useAppStore.getState().completeDailyChallenge(true)).toEqual({
      awarded: true,
    });
    expect(progressOf().totalXP).toBe(50);
    expect(useAppStore.getState().completeDailyChallenge(true)).toEqual({
      awarded: false,
    });
    expect(progressOf().totalXP).toBe(50);
  });

  it("pays the weekly reward only when the goal is met and once per week", () => {
    expect(useAppStore.getState().claimWeeklyReward()).toBe(false);
    useAppStore.getState().updateSettings({ weeklyGoalXP: 50 });
    useAppStore.getState().completeDailyChallenge(true);
    expect(weekXP(progressOf())).toBe(50);
    expect(useAppStore.getState().claimWeeklyReward()).toBe(true);
    expect(progressOf().totalXP).toBe(150);
    expect(useAppStore.getState().claimWeeklyReward()).toBe(false);
    expect(weekXP(progressOf(), addDays(getDateKey(), 10))).toBe(0);
  });

  it("improves sprint best scores and grants XP only for new correct answers", () => {
    const first = useAppStore.getState().recordSprint(3, 5);
    expect(first).toEqual({ improved: true, xp: 15 });
    const worse = useAppStore.getState().recordSprint(2, 5);
    expect(worse).toEqual({ improved: false, xp: 0 });
    const perfect = useAppStore.getState().recordSprint(5, 5);
    expect(perfect).toEqual({ improved: true, xp: 20 });
    expect(progressOf().sprint).toMatchObject({ bestCorrect: 5, bestTotal: 5 });
  });
});

describe("flashcard spaced repetition", () => {
  const cardId = FLASHCARDS[0].id;
  const today = getDateKey();

  it("schedules due dates by quality and resets on a lapse", () => {
    useAppStore.getState().reviewFlashcard(cardId, 2);
    let fp = progressOf().flashcards[cardId];
    expect(fp).toMatchObject({ reps: 1, interval: 1, lapses: 0 });
    expect(fp.due).toBe(addDays(today, 1));
    expect(fp.ease).toBe(2.5);

    useAppStore.getState().reviewFlashcard(cardId, 3);
    fp = progressOf().flashcards[cardId];
    expect(fp.reps).toBe(2);
    expect(fp.interval).toBe(3);
    expect(fp.ease).toBeCloseTo(2.6);

    useAppStore.getState().reviewFlashcard(cardId, 0);
    fp = progressOf().flashcards[cardId];
    expect(fp).toMatchObject({ reps: 0, interval: 1, lapses: 1 });
    expect(fp.ease).toBeCloseTo(2.4);
    // 3 reviews x 1 XP plus the 20 XP flashcard daily quest.
    expect(progressOf().totalXP).toBe(23);
  });
});

describe("boss battles", () => {
  const boss = BOSSES[0];

  it("tracks attempts, stage rewards and one-time defeat rewards", () => {
    expect(
      useAppStore.getState().recordBossStage(boss.id, boss.stages[0].id, false),
    ).toEqual({
      defeatedNow: false,
    });
    expect(progressOf().bosses[boss.id].attempts).toBe(1);

    let total = 0;
    boss.stages.forEach((stage, i) => {
      const res = useAppStore
        .getState()
        .recordBossStage(boss.id, stage.id, true);
      total += stage.xp;
      expect(res.defeatedNow).toBe(i === boss.stages.length - 1);
    });
    const bp = progressOf().bosses[boss.id];
    expect(bp.defeated).toBe(true);
    expect(bp.stagesDone).toHaveLength(boss.stages.length);
    expect(bp.bestStage).toBe(boss.stages.length);
    expect(bp.defeatedAt).toBeTruthy();
    expect(progressOf().totalXP).toBe(total + boss.rewardXP);
    expect(progressOf().badges).toContain(boss.badgeId);

    // Replaying a cleared stage must not farm XP.
    const replay = useAppStore
      .getState()
      .recordBossStage(boss.id, boss.stages[0].id, true);
    expect(replay.defeatedNow).toBe(false);
    expect(progressOf().totalXP).toBe(total + boss.rewardXP);
  });

  it("stores the Game Maker project submission", () => {
    const finalBoss = BOSSES[4];
    const projectStage = finalBoss.stages[finalBoss.stages.length - 1];
    useAppStore
      .getState()
      .recordBossStage(finalBoss.id, projectStage.id, true, {
        code: "print('game')",
        template: "quiz-game",
      });
    expect(progressOf().bosses[finalBoss.id]).toMatchObject({
      template: "quiz-game",
      projectCode: "print('game')",
    });
  });
});

describe("notes, bookmarks, snippets and history", () => {
  it("adds, edits and deletes notes and toggles bookmarks", () => {
    const s = useAppStore.getState();
    s.addNote(chapter.id, "   ");
    expect(progressOf().notes).toHaveLength(0);
    s.addNote(chapter.id, "  remember slicing  ");
    expect(progressOf().notes[0].text).toBe("remember slicing");
    const noteId = progressOf().notes[0].id;
    s.updateNote(noteId, "updated");
    expect(progressOf().notes[0].text).toBe("updated");
    s.deleteNote(noteId);
    expect(progressOf().notes).toHaveLength(0);

    s.toggleBookmark(chapter.id, "theory", 0, "Lesson 1");
    expect(progressOf().bookmarks).toHaveLength(1);
    s.toggleBookmark(chapter.id, "theory", 0, "Lesson 1");
    expect(progressOf().bookmarks).toHaveLength(0);
  });

  it("manages snippets and caps run history at 30 entries", () => {
    const s = useAppStore.getState();
    const id = s.createSnippet({ title: "  Trial  ", code: "print(1)" });
    const second = s.createSnippet({});
    expect(useAppStore.getState().activeSnippetId).toBe(second);
    s.updateSnippet(id, { title: "Renamed", stdin: "42" });
    expect(
      useAppStore.getState().snippets.find((x) => x.id === id),
    ).toMatchObject({
      title: "Renamed",
      stdin: "42",
      code: "print(1)",
    });
    s.deleteSnippet(second);
    expect(useAppStore.getState().activeSnippetId).toBe(id);
    s.deleteSnippet(id);
    expect(useAppStore.getState().activeSnippetId).toBeNull();

    for (let i = 0; i < 35; i++) {
      useAppStore.getState().addHistory({
        title: `run ${i}`,
        code: "pass",
        stdin: "",
        output: String(i),
        error: null,
        durationMs: 1,
        at: i,
      });
    }
    expect(useAppStore.getState().history).toHaveLength(30);
    expect(useAppStore.getState().history[0].title).toBe("run 34");
  });
});

describe("backup, restore and legacy migration", () => {
  it("round-trips state through export and parse", () => {
    completeChapter(chapter.id);
    const state = useAppStore.getState();
    const exported = serializeBackup({
      version: 2,
      progress: state.progress,
      settings: state.settings,
      snippets: state.snippets,
      activeSnippetId: state.activeSnippetId,
      history: state.history,
    });
    const parsed = parseBackup(exported);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.state.progress.totalXP).toBe(state.progress.totalXP);
    expect(parsed.state.progress.completedChapters).toEqual([chapter.id]);
    expect(parsed.state.settings.profileName).toBe("Learner");

    useAppStore.getState().resetProgress();
    expect(progressOf().completedChapters).toEqual([]);
    useAppStore.getState().importState(parsed.state);
    expect(progressOf().completedChapters).toEqual([chapter.id]);
  });

  it("rejects malformed or wrong-version backups", () => {
    expect(parseBackup("not json").ok).toBe(false);
    expect(parseBackup("[]").ok).toBe(false);
    expect(parseBackup(JSON.stringify({ version: 3, progress: {} })).ok).toBe(
      false,
    );
    expect(parseBackup(JSON.stringify({ hello: "world" })).ok).toBe(false);
    // A backup without progress is invalid, but unknown fields are normalized safely.
    const clean = normalizeAppState({
      progress: { totalXP: "lots", chapters: { nope: {} } },
    });
    expect(clean.progress.totalXP).toBe(0);
    expect(clean.progress.chapters).toEqual({});
    expect(clean.settings.fontSize).toBe(16);
  });

  it("migrates v1 progress and settings into the v2 shape", () => {
    const legacyProgress = {
      currentChapter: CHAPTERS[2].id,
      totalXP: 1234,
      streak: 4,
      lastActiveDate: "2026-01-01",
      xpHistory: { "2026-01-01": 80 },
      completedChapters: [CHAPTERS[0].id],
      chapterProgress: {
        [CHAPTERS[0].id]: {
          theoryDone: true,
          challengesCompleted: ["0", "1"],
          quizScore: 80,
          funTaskDone: true,
          xpEarned: 200,
        },
        [CHAPTERS[1].id]: {
          theoryDone: true,
          challengesCompleted: [],
          quizScore: 40,
          funTaskDone: false,
          xpEarned: 10,
        },
        unknownChapter: { theoryDone: true },
      },
      bossLevel: { defeated: true, level: 1 },
      badges: ["legacy-badge"],
    };
    const migrated = migrateLegacy(legacyProgress, {
      freeRoam: true,
      fontSize: 19,
      soundEnabled: false,
      hapticsEnabled: true,
      activeTheme: "green",
    });
    expect(migrated.version).toBe(2);
    expect(migrated.progress.currentChapter).toBe(CHAPTERS[2].id);
    expect(migrated.progress.totalXP).toBe(1234);
    expect(migrated.progress.completedChapters).toEqual([CHAPTERS[0].id]);
    expect(migrated.progress.chapters[CHAPTERS[0].id]).toMatchObject({
      theoryRead: [0],
      challengesDone: ["0", "1"],
      quizPassed: true,
      funTaskDone: true,
    });
    expect(migrated.progress.chapters[CHAPTERS[1].id].quizPassed).toBe(false);
    expect(migrated.progress.chapters.unknownChapter).toBeUndefined();
    expect(migrated.progress.bosses["game-maker"].defeated).toBe(true);
    expect(migrated.settings).toMatchObject({
      freeRoam: true,
      fontSize: 19,
      soundEnabled: false,
      hapticsEnabled: true,
      activeTheme: "default",
    });
  });

  it("handles empty or corrupt legacy input without throwing", () => {
    expect(migrateLegacy(null, null).version).toBe(2);
    expect(migrateLegacy("garbage", 42).progress.totalXP).toBe(0);
  });
});
