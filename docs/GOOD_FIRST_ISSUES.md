# Good first issues

Five concrete starter tasks for PyQuest. App file paths are relative to `python-learn-app/` unless noted. Open an issue or comment on one before starting so work does not overlap.

---

## 1. Run code with Ctrl/Cmd + Enter

**Why:** The editor already supports keyboard shortcuts for undo/redo and brackets, but running code still needs a tap on the Run button. On a tablet or desktop that slows down the write → run loop.

**Files:** `src/components/CodeEditor.tsx`, `src/screens/Playground.tsx`, `src/components/ChallengeCard.tsx`, `src/screens/Boss.tsx`

**What to do:**

- Add an optional `onRun?: () => void` prop to `CodeEditor` and bind `Mod-Enter` in the CodeMirror keymap (use `Prec.highest` so it wins over default bindings).
- Pass `handleRun` from `Playground`, `ChallengeCard` and `Boss`.
- Show a small shortcut hint on desktop only, for example `Ctrl/⌘ + Enter`, without crowding the mobile buttons.

**Done when:** pressing `Ctrl+Enter` (or `Cmd+Enter` on macOS) runs the current code in My Python, chapter challenges and Boss Level, the button shows its running state, and `npm run build` passes.

---

## 2. Back up and restore My Python snippets

**Why:** Saved snippets live only in `localStorage`, so clearing browser data or switching phones loses them.

**Files:** `src/screens/Playground.tsx`

**What to do:**

- Add Export JSON and Import JSON buttons to the Saved snippets card.
- Export downloads `{ version: 1, snippets: [...] }` as `pyquest-snippets.json`.
- Import reads a file with `<input type="file" accept="application/json">`, validates the shape and size, merges without duplicates, and shows an inline error for bad files instead of throwing.
- Keep the existing 20-snippet cap and draft autosave working.

**Done when:** exporting and re-importing on a fresh browser profile restores the snippets, malformed JSON shows a clear message, and `npm run build` passes.

---

## 3. Add a CI workflow that validates chapter data

**Why:** GitHub Pages deploys on every push, but nothing checks that the build or the 24 chapter objects are valid before deploying.

**Files:** new `.github/workflows/ci.yml`, `package.json`, `src/data/chapters.ts`

**What to do:**

- Add a `validate` script that imports the chapter data (for example with `tsx` or a small Node test) and asserts: unique ids, consecutive indexes, non-empty theory/examples/challenges/quiz/funTask, valid quiz answer types, and that the badge list has unique ids.
- Add a GitHub Actions workflow triggered on `pull_request` and `push` that runs `npm ci`, `npm run build` in `python-learn-app/`, and the validation script.
- Keep the existing Pages deploy workflow unchanged.

**Done when:** the workflow is green on a valid branch and fails when a deliberately broken chapter fixture is introduced.

---

## 4. Add an error boundary so a screen crash never blanks the app

**Why:** A runtime error in one screen currently unmounts the whole React tree and leaves a blank page with no way back.

**Files:** `src/App.tsx`, `src/components/Shell.tsx`

**What to do:**

- Add a small class-based `ErrorBoundary` component with a reset button and a link back to Home.
- Wrap `<Outlet />` inside `Shell.tsx` (and the splash route in `App.tsx`) so one broken screen shows a friendly card instead of a blank page.
- Make sure the fallback uses existing design-system classes such as `.card`, `.empty-state` and `.btn`.

**Done when:** throwing inside a screen shows the fallback with working recovery buttons, navigation to other tabs still works, and `npm run build` passes.

---

## 5. Add tests for XP, levels, chapter progress and streaks

**Why:** Level thresholds, chapter completion and streaks drive most of the rewards in the app, but none of that logic has automated tests.

**Files:** `src/data/chapters.ts`, `src/store/appStore.ts`, `package.json`

**What to do:**

- Add a lightweight test runner (Vitest or Node's built-in test runner) with a `test` script.
- Cover `getLevelFromXP` / `getLevelProgress` at level boundaries, `getChapterProgressPercent` / `isChapterComplete`, `isChapterUnlocked` in sequential and free-roam modes, and the streak update logic (`same day`, `next day`, `gap`).
- Refactor only if needed to make the pure helpers testable without a DOM.

**Done when:** `npm test` runs the suite locally and in CI, all cases pass, and `npm run build` is unaffected.
