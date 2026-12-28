# Good first issues

Concrete starter tasks for PyQuest v2. App file paths are relative to `python-learn-app/` unless noted. Open an issue or comment on one before starting so work does not overlap.

---

## 1. Expand the mastery-chapter quizzes

**Why:** The 24 core chapters each have 8 quiz questions, while the 10 mastery chapters (indexes 24–33) currently have 3 each. More questions make the mastery track a stronger check of understanding.

**Files:** `src/data/advancedChaptersA.ts`, `src/data/advancedChaptersB.ts`, `src/data/chapters.ts`

**What to do:**

- Add 2–3 extra questions to each mastery chapter's `quiz` array, mixing multiple-choice, fill-in-the-blank, predict-the-output and spot-the-bug types where the type supports them.
- Keep every question's answer valid for Pyodide 0.26.2 (stdlib only; no `hashlib`/`ssl`/network).
- Run `npm test` to confirm content validation and quiz rules still pass.

**Done when:** every mastery chapter has at least 5 valid quiz questions, `npm test` passes, and any code in explanations is correct.

---

## 2. E2E test for progress persistence and offline Python

**Why:** The Playwright suite covers navigation, the runner and the offline app shell, but not that progress survives a reload or that Python itself runs while offline after the service worker is active.

**Files:** `e2e/app.spec.ts`

**What to do:**

- Add a test that completes a small action in a chapter (for example opens a theory page or runs a practice question), reloads, and asserts the XP/progress is still shown.
- Add a test that loads `/playground`, waits for the service worker to control the page, switches the browser context offline, runs the starter snippet, and asserts `Hello, PyQuest!` still appears.
- Reuse the existing `trackErrors` and `expectNoHorizontalOverflow` helpers.

**Done when:** `npm run build && npm run e2e` passes on both mobile and desktop projects.

---

## 3. Add more My Python starter templates

**Why:** The template picker has four examples. A few more cover common beginner tasks and show off the offline runner.

**Files:** `src/screens/Playground.tsx` (`TEMPLATES`)

**What to do:**

- Add templates for FizzBuzz, a temperature converter using `input()` (with matching sample stdin), and a dictionary word-count example.
- Give each a short description and make sure the code runs cleanly in the offline runtime with no network access.
- Keep the existing picker behaviour unchanged.

**Done when:** every template runs successfully from the picker in My Python, and `npm run build` passes.

---

## 4. Add an automated accessibility check

**Why:** The app has focus rings, ARIA roles, a skip link and reduced-motion support, but no automated regression check for accessibility.

**Files:** `e2e/app.spec.ts`, `package.json`

**What to do:**

- Add `@axe-core/playwright` as a dev dependency and run an axe scan on `/home`, `/chapters`, `/chapter/welcome-to-terminal`, `/playground` and `/boss` in a Playwright test.
- Fail on serious or critical WCAG 2.2 A/AA violations, and print the rule ids and target selectors in the failure output.
- Fix any real violations the scan finds (colour contrast, missing labels, heading order).

**Done when:** the new e2e test passes on mobile and desktop in `npm run e2e`.

---

## Ideas without a full spec yet

- More flashcards and fix-the-bug exercises.
- Translations / localisation for the UI and chapter content.
- Tablet-specific layouts for the chapter workspace.
