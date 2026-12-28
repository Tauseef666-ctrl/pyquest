<div align="center">

<img src="../logo.png" alt="PyQuest logo" width="180" />

# PyQuest

### An offline-first, gamified Python learning platform for phone and browser

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FFBD33?style=flat-square&logo=python&logoColor=white)](https://pyodide.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

**Learn Python by questing — right from your phone or browser.**

No server. No ads. No account. No CDN at runtime. Just you, your device, and Python.

[Getting Started](#-getting-started) • [Features](#-features) • [Chapters](#-chapters) • [Bosses](#-boss-battles) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## About

**PyQuest** is an interactive learning app for Python beginners and improvers. It combines structured lessons, hands-on coding exercises, quizzes, boss battles and a personal **My Python** workspace with a mobile-first dark terminal interface. Everything runs locally: Python (Pyodide 0.26.2 + SQLite), fonts and app assets ship with the build, and the service worker precaches them so the app and code runner keep working offline after the first load.

- **No backend** — static files; Python runs in the browser via Pyodide (WebAssembly)
- **Offline-first PWA** — installable web manifest, service worker, bundled fonts (Manrope + Fira Code)
- **Works on Android** — native project in `android/` with themed icons, splash, hardware back, sound/haptics and optional local study reminders
- **Local progress** — stored under `pyquest.v2.state` in `localStorage`, with migration from v1 and JSON backup/restore

---

## Features

### Core Learning

- **34 chapters**: 24 core chapters from `print()` to a capstone, plus 10 mastery chapters covering testing, project structure, type hints, the standard library, SQLite, async, scraping, APIs, data analysis and Git/CLI
- **Every chapter has** theory pages, worked examples with expected output, coding challenges with hints, a quiz, a fun task and a recap
- **Checkpoints and progress** — chapter tabs track theory, examples, challenges, quiz, fun task and recap; mastery chapters unlock after the core path is complete
- **Real code execution** — chapters, practice, bosses and My Python all run Python 3.12 locally, with output, errors and run time shown inline
- **Full-text search** — find chapters by title, topic or keyword

### My Python Workspace

- **Offline runner** — Pyodide bundle served from the app itself, plus `input()` stdin support and optional SQLite
- **Multiple saved snippets/tabs** with search, rename and autosave
- **Starter templates** — Hello, `input()` echo, list transforms and a real SQLite demo
- **Run history** — recent runs kept on-device with output previews
- **Copy/share output, export `.py`, Ctrl/Cmd+Enter to run**
- **Readable tracebacks** — cleaned Python errors instead of raw HTML

### Practice & Study

- **Adaptive practice** — difficulty follows your recent results
- **Timed sprint** — quick-fire challenge set with a timer and best score
- **Daily challenge** — one deterministic challenge per day
- **Fix-the-bug and predict-the-output drills**
- **Topic practice and missed-question review**
- **Flashcards with spaced repetition**, glossary, notes and bookmarks
- **Daily quests and weekly XP goal** with XP rewards

### Gamification

- **XP and levels** with titles, animated XP counters and progress rings
- **Boss Battles** — 5 multi-stage coding battles with HP, stage progress, XP and badges
- **Daily streak** tracked on activity, with longest-streak best
- **26 badges** (achievements plus boss badges)
- **Skill Tree** — visual path across modules with animated connections
- **Insights** — real 7-day XP chart and 28-day activity calendar
- **Completion certificates** — downloadable PNG
- **5 unlockable themes** (default Python blue/yellow, cobalt, ember, violet, terminal)

### Android Native

- Themed launcher icon, adaptive icon with monochrome layer, and Android 12 splash screen
- Dark status/navigation bar and background matching the app (no white flash)
- Hardware back-button navigation
- Optional sound and haptic feedback
- Optional local daily study reminder (`@capacitor/local-notifications`) with permission request, toggle and time picker
- Versioned releases signed outside the repository; v2.0.0 uses the same key as v1.1.0 for in-place upgrades

---

## Chapters

### Core path (0–23)

| #   | Chapter                     | Topics                                               |
| --- | --------------------------- | ---------------------------------------------------- |
| 0   | Welcome to the Terminal     | Python intro, `print()`, comments                    |
| 1   | Variables & Data Types      | int, float, str, bool, type casting                  |
| 2   | All Operators               | Arithmetic, assignment, comparison, logical, bitwise |
| 3   | Strings & Text Manipulation | Slicing, f-strings, methods                          |
| 4   | Conditionals                | if/elif/else, ternary, match-case                    |
| 5   | Loops                       | for, while, range, break/continue                    |
| 6   | Lists                       | Indexing, slicing, comprehensions                    |
| 7   | Tuples & Sets               | Immutable sequences, set operations                  |
| 8   | Dictionaries                | CRUD, nested dicts, comprehension                    |
| 9   | Functions                   | args, kwargs, scope, lambda                          |
| 10  | Recursion                   | Recursive thinking, base cases                       |
| 11  | Error Handling              | try/except, custom exceptions                        |
| 12  | File Handling               | read/write, JSON I/O                                 |
| 13  | Modules & Packages          | import, stdlib tour                                  |
| 14  | OOP I                       | Classes, objects, `__init__`                         |
| 15  | OOP II                      | Inheritance, polymorphism, dunder methods            |
| 16  | Iterators & Generators      | yield, generator expressions                         |
| 17  | Decorators & Closures       | Function decorators, closures                        |
| 18  | Comprehensions Deep Dive    | List/dict/set comprehensions                         |
| 19  | Regular Expressions         | Pattern matching, regex                              |
| 20  | Working with APIs & JSON    | JSON data and HTTP concepts                          |
| 21  | Algorithmic Thinking        | Sorting, searching, complexity                       |
| 22  | Data Structures             | Stacks, queues, linked lists                         |
| 23  | Mini Projects Capstone      | Text adventure engine                                |

### Mastery track (24–33, unlock after the core path)

| #   | Chapter                         | Topics                                          |
| --- | ------------------------------- | ----------------------------------------------- |
| 24  | Testing & Debugging             | unittest, assertions, reading tracebacks        |
| 25  | Project Structure, venv & pip   | packages, `__main__`, requirements              |
| 26  | Type Hints & Modern Python      | typing, dataclasses, protocols                  |
| 27  | Python Standard Library Tour    | collections, itertools, functools, pathlib      |
| 28  | SQLite & Databases              | sqlite3, schema, queries in the offline runtime |
| 29  | Async Python & Concurrency      | asyncio, tasks, queues                          |
| 30  | Web Scraping & Automation       | HTML parsing, automation patterns               |
| 31  | APIs & JSON with urllib         | requesting and structuring API data             |
| 32  | Data Analysis Basics            | CSV, statistics, structuring datasets           |
| 33  | Git & CLI for Python Developers | Git workflow, argparse, shell tooling           |

---

## Boss Battles

Bosses sit between modules and unlock when their chapter block is complete. Each has its own brief, 4 stages, animated battle UI, HP and rewards.

| Boss             | Unlocks after          | Reward badge            |
| ---------------- | ---------------------- | ----------------------- |
| Syntax Sentinel  | Chapters 0–4           | `boss-syntax-sentinel`  |
| Loop Leviathan   | Chapters 5–9           | `boss-loop-leviathan`   |
| Object Overlord  | Chapters 10–14         | `boss-object-overlord`  |
| Protocol Phantom | Chapters 15–19         | `boss-protocol-phantom` |
| Game Maker       | Chapters 20–23 (final) | `boss-game-maker`       |

The final boss is a Game Maker project: pick a template, build the game from the brief, and submit the project stage to complete the arena.

---

## Screenshots

<div align="center">

|                                     Splash                                      |                                          Home                                           |                                     Chapters                                     |                                        Chapter                                         |                                         My Python                                          |
| :-----------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: |
| <img src="../screenshots/splash.png" alt="PyQuest splash screen" width="160" /> |     <img src="../screenshots/home.png" alt="PyQuest home dashboard" width="160" />      | <img src="../screenshots/chapters.png" alt="PyQuest chapter list" width="160" /> | <img src="../screenshots/chapter.png" alt="PyQuest chapter theory page" width="160" /> | <img src="../screenshots/playground.png" alt="PyQuest My Python playground" width="160" /> |
|   <img src="../screenshots/boss.png" alt="PyQuest boss arena" width="160" />    | <img src="../screenshots/profile.png" alt="PyQuest profile and insights" width="160" /> |                                                                                  |                                                                                        |                                                                                            |

</div>

---

## Tech Stack

| Technology                    | Purpose                                                       |
| ----------------------------- | ------------------------------------------------------------- |
| React 19 + TypeScript 5.7     | UI and type-safe app code                                     |
| Vite 6                        | Build tool and dev server                                     |
| Framer Motion 12              | Page, progress, tab and battle animations                     |
| Pyodide 0.26.2 + sqlite3      | Offline Python 3.12 runtime in WebAssembly                    |
| CodeMirror 6                  | Python editor                                                 |
| Zustand 5                     | State management and persistence                              |
| Capacitor 7                   | Android packaging, status bar, splash, haptics, notifications |
| Vitest + Playwright           | Unit tests and browser smoke tests                            |
| Service worker + web manifest | Offline PWA shell and install prompt                          |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [npm](https://www.npmjs.com/)
- For Android builds: JDK 21 and the Android SDK (platform 35, build-tools)

### Web (browser)

```bash
git clone https://github.com/Tauseef666-ctrl/pyquest.git
cd pyquest/python-learn-app
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

`predev`/`prebuild` copy the Pyodide runtime bundle and SQLite package from `node_modules` and `vendor/` into `public/pyodide/`; these generated folders are gitignored. Fonts are copied from the bundled `@fontsource` packages as well.

Production build and preview:

```bash
npm run build   # tsc -b + vite build + service worker generation
npm run preview
```

The GitHub Pages demo is built with `PYQUEST_BASE=/pyquest/` and deployed by `.github/workflows/pages.yml`, which also runs unit tests first.

### Tests

```bash
npm test                              # Vitest: chapter content validation + store logic
npm run build && npm run e2e          # Playwright smoke tests (mobile 390x844 + desktop 1280x800)
```

Playwright starts `vite preview` on port 4173, checks every main route for console/page errors and horizontal overflow, runs Python in My Python (including `input()` stdin), and verifies the service worker serves the app shell while offline.

### Android

The Android project lives in `android/` and uses Capacitor 7.

```bash
# Regenerate launcher, adaptive, monochrome and splash assets from scripts/logo-svg.mjs
npm run android:assets

# Build the web app, sync Capacitor and assemble a signed release APK
bash scripts/build-android.sh
```

The build script copies the APK to `../releases/python-learn-app.apk`. Release signing is read from `~/.config/pyquest/android-signing/keystore.properties` (override with `PYQUEST_KEYSTORE_PROPERTIES`); keystores and passwords are never committed, and an unsigned build is produced if the file is absent.

---

## Architecture Notes

- **Persistence** — `src/store/appStore.ts` holds versioned `AppState` (`version: 2`) with progress, settings, snippets, active tab and run history. `src/utils/backup.ts` normalizes backups, rejects malformed files and migrates legacy v1 keys (`python_learn_progress`, `python_learn_settings`).
- **Content as data** — chapters, bosses, game templates, flashcards, glossary, fix-the-bug, predict-output, practice banks and achievements are typed data modules under `src/data/`, validated by `src/data/__tests__/content.test.ts`.
- **Offline runtime** — `src/utils/pyodide.ts` loads `/pyodide/pyodide.js` from the app origin, supports `input()` via stdin, runs asyncio through a virtual-time loop, and loads the bundled SQLite package on demand.
- **Service worker** — `scripts/generate-sw.mjs` runs after `vite build`, precaches every built file (including the Python runtime and fonts) with relative URLs so the app works under `/pyquest/`, and falls back to the cached SPA shell for navigations.
- **Accessibility & motion** — skip link, focus-visible rings, ARIA roles for tabs/dialogs/notifications, 44px touch targets, and a global `prefers-reduced-motion` fallback.

---

## Project Structure

```text
python-learn-app/
├── android/                # Capacitor Android project (signing kept external)
├── e2e/                    # Playwright smoke specs
├── scripts/
│   ├── copy-vendor.mjs     # Copy Pyodide + SQLite + fonts into build inputs
│   ├── generate-assets.mjs # Export web/Android icons and splash from SVG
│   ├── generate-sw.mjs     # Write dist/sw.js precache manifest
│   ├── logo-svg.mjs        # Vector brand source
│   ├── python-mark.mjs
│   └── build-android.sh    # Signed release APK build
├── src/
│   ├── components/         # Shell, CodeEditor, Runner, QuizCard, Charts, Logo, UI primitives
│   ├── screens/            # Splash, Home, Chapters, ChapterDetail, Playground, Practice, Boss, BossBattle, Study, Profile, Settings, SkillTreeMapScreen
│   ├── data/               # Chapters, bosses, game templates, practice, study, themes, achievements
│   ├── store/              # Zustand store + UI notices + tests
│   ├── styles/             # Design tokens and screen styles
│   └── utils/              # Pyodide runner, backup, certificates, dates, feedback, native glue
├── public/                 # Manifest, generated icons and Pyodide bundle (gitignored runtime)
├── vendor/                 # sqlite3 package bundled for offline use
├── capacitor.config.ts
├── playwright.config.ts
├── vitest.config.ts
├── vite.config.ts
├── package.json
└── README.md
```

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) and [good first issues](../docs/GOOD_FIRST_ISSUES.md).

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes
4. **Push** to the branch
5. **Open** a Pull Request

### Ideas for Contributions

- Add translations and more quiz question types
- Expand the flashcard deck and practice banks
- Add tablet-specific layouts for the chapter workspace
- Improve animations, accessibility and polish

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [Pyodide](https://pyodide.org/) — Python in the browser via WebAssembly
- [Capacitor](https://capacitorjs.com/) — Native Android runtime
- [CodeMirror](https://codemirror.net/) — Extensible code editor
- [Zustand](https://zustand-demo.pmnd.rs/) — State management
- [Framer Motion](https://motion.dev/) — Animation library

---

<div align="center">

**PyQuest — because everyone deserves to learn to code.**

If this helped you learn Python, consider giving it a ⭐

</div>
