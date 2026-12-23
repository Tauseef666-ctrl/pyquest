# Good first issues

Five concrete starter tasks for PyQuest. App file paths are relative to `python-learn-app/` unless noted. Open an issue or comment on one before starting so work does not overlap.

---

## 1. Show Python output in `ChallengeCard`

**Why:** `ChallengeCard` has an output panel and an `onRun` prop, but the button result is ignored, so running a challenge in ChapterDetail or Practice does not display what Python printed.

**Files:** `src/components/ChallengeCard.tsx`, `src/screens/ChapterDetail.tsx`, `src/screens/Practice.tsx`

**What to do:**
- Change `onRun` to return `Promise<string | null>` (or the `{ output, error }` object from `runPythonCode`).
- Make `handleRun` async, await the result, and store it in the existing `output` state.
- Show a loading state while waiting; keep `Reset` clearing output.

**Done when:** pressing Run in a chapter challenge or Practice shows the returned stdout/error, Reset clears it, and `npm run build` passes.

---

## 2. Replace the mock 7-day XP chart with real history

**Why:** `Profile.tsx` renders a hard-coded `mockXpGrowth = [120, 95, 180, 150, 210, 85, 200]` array, so the chart never reflects what the learner did.

**Files:** `src/screens/Profile.tsx`, `src/store/appStore.ts`, `src/utils/db.ts`

**What to do:**
- Add a small persisted `xpHistory: Record<string, number>` keyed by local date (`YYYY-MM-DD`), updated wherever XP is added.
- Keep defaults backward-compatible for existing `localStorage` data.
- Render the last 7 days in the chart; show empty/zero bars for new learners.

**Done when:** earning XP updates today's bar, reloading keeps the history, and `mockXpGrowth` is gone.

---

## 3. Fix level-relative XP progress bars

**Why:** `Home.tsx` and `Profile.tsx` use `progress.totalXP` against `progress.level * 500`. Level thresholds accumulate (level 1 needs 500 XP, level 2 needs 1,000 more, etc.), so the bar and "XP to next level" text are wrong after level 1.

**Files:** `src/screens/Home.tsx`, `src/screens/Profile.tsx`, `src/utils/chapters.ts` / `src/data/chapters.ts`

**What to do:**
- Derive XP earned inside the current level from `getLevelFromXP` / `getXPThreshold` / `getXPToNextLevel` instead of multiplying raw total XP.
- Use the same calculation in both screens.

**Done when:** at 600 total XP (level 2), the bar shows 100 / 1,000 toward level 3, and the screens agree at every level boundary.

---

## 4. Make Sound & Haptics settings functional

**Why:** Settings exposes `soundEnabled` and `hapticsEnabled` toggles, and the store persists them, but nothing in the app reads them.

**Files:** `src/screens/Settings.tsx`, `src/store/appStore.ts`, `src/components/ChallengeCard.tsx`, `src/screens/ChapterDetail.tsx`

**What to do:**
- Add a tiny feedback helper (for example `src/utils/feedback.ts`) that checks the store flags.
- Play a short Web Audio beep on correct answers and call Capacitor Haptics on supported devices; fail silently if audio/haptics are unavailable.
- Keep both toggles off-switch immediate.

**Done when:** turning a toggle off stops its effect, turning it on restores it, and no errors appear in a normal desktop browser.

---

## 5. Add accessible names and focus states to navigation controls

**Why:** The bottom navigation mixes emoji and text, and the chapter back button is an unlabeled `←` button, which makes screen-reader and keyboard use harder.

**Files:** `src/components/BottomNav.tsx`, `src/screens/ChapterDetail.tsx`

**What to do:**
- Add `aria-label`s to `NavLink`s (for example "Home", "Chapters") and mark decorative emoji with `aria-hidden="true"`.
- Add `aria-label="Back to chapters"` to the ChapterDetail back button.
- Add a clear `:focus-visible` outline for both controls, and ensure tap targets stay at least 44px tall where practical.

**Done when:** tabbing through the app shows visible focus rings, screen readers announce plain labels without emoji, and `npm run build` passes.
