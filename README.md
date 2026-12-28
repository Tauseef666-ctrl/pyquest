<div align="center">

<img src="logo.png" alt="PyQuest logo" width="220" />

# PyQuest

**Learn Python by questing — 34 gamified chapters, 5 boss battles, a real offline Python workspace, and an Android APK.**

[![Download APK](https://img.shields.io/badge/Download-APK-4B8BBE?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Tauseef666-ctrl/pyquest/releases/latest)
[![Run in browser](https://img.shields.io/badge/Run_in_browser-Live_demo-FFD43B?style=for-the-badge&logo=googlechrome&logoColor=black)](https://tauseef666-ctrl.github.io/pyquest/)
[![Report bug](https://img.shields.io/badge/Report_a_bug-GitHub_Issues-ff4444?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tauseef666-ctrl/pyquest/issues/new)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FFBD33?style=flat-square&logo=python&logoColor=white)](https://pyodide.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Tauseef666-ctrl/pyquest?style=flat-square&color=yellow)](https://github.com/Tauseef666-ctrl/pyquest/stargazers)
[![Issues](https://img.shields.io/github/issues/Tauseef666-ctrl/pyquest?style=flat-square&color=red)](https://github.com/Tauseef666-ctrl/pyquest/issues)

</div>

---

## Who it's for

- **Absolute beginners** who want guided lessons, hands-on challenges, boss fights and quick wins instead of passive videos.
- **Phone-first learners** who want to practise Python on Android or in a browser without installing Python — including offline.
- **Teachers and study groups** looking for a self-contained, no-account practice app.
- **Contributors** who want a compact React + TypeScript + Pyodide codebase to learn from and improve.

---

## 60-second quickstart

### Run it in the browser

Open **[tauseef666-ctrl.github.io/pyquest](https://tauseef666-ctrl.github.io/pyquest/)** and start Chapter 1. No account or install needed. Pyodide, SQLite and fonts are bundled with the app and cached by a service worker, so after the first load the whole app — including code execution — works offline. You can install it to your home screen as a PWA.

### Run it locally

Requires Node.js 20+.

```bash
git clone https://github.com/Tauseef666-ctrl/pyquest.git
cd pyquest/python-learn-app
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Install on Android

Download the latest **[APK from Releases](https://github.com/Tauseef666-ctrl/pyquest/releases/latest)**. Enable "Install from unknown sources" if Android asks. v2.0.0 is signed with the same key as v1.1.0, so it upgrades in place; your existing v1 progress is migrated on first launch.

---

## What you can do

- **Follow a full Python path** — 24 core chapters from `print()` to a text-adventure capstone, plus 10 mastery chapters: Testing & Debugging, Project Structure, Type Hints, Standard Library Tour, SQLite & Databases, Async & Concurrency, Web Scraping & Automation, APIs & JSON, Data Analysis, and Git & CLI.
- **Learn each chapter in passes** — theory pages, worked examples with expected output, coding challenges with hints, a quiz, a fun task, a recap, and a saved checklist.
- **Fight 5 bosses** — Syntax Sentinel, Loop Leviathan, Object Overlord, Protocol Phantom and the final Game Maker project, each a multi-stage coding battle with HP, stages, XP and badges. Bosses unlock when their chapter block is complete.
- **Write your own code in My Python** — offline runner with `input()` stdin support, multiple saved snippets/tabs with search, starter templates, run history, copy/share output, `.py` export, and Ctrl/Cmd + Enter to run.
- **Practise deliberately** — adaptive difficulty, timed sprint, daily challenge, fix-the-bug and predict-the-output drills, topic practice and missed-question review. Daily quests and a weekly XP goal keep the streak moving.
- **Study smarter** — flashcards with spaced repetition, glossary, notes and bookmarks, and full-text chapter search.
- **See your progress** — XP and levels, streak, real 7-day XP chart, 28-day activity calendar, 26 badges, skill tree, completion certificates, and 5 unlockable themes.
- **Keep your data on your device** — progress, settings and snippets live on-device with a versioned schema and v1 migration, plus JSON backup/restore. There is no login, ads, tracking, or backend.
- **Built for Android** — themed launcher/adaptive/monochrome icons, Android 12 splash, dark status bar, hardware back navigation, optional sound and haptics, and an optional local daily study reminder.

---

## Screenshots

<div align="center">

|                                    Splash                                    |                                         Home                                         |                                   Chapters                                    |                                       Chapter                                       |                                        My Python                                        |
| :--------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
| <img src="screenshots/splash.png" alt="PyQuest splash screen" width="160" /> |     <img src="screenshots/home.png" alt="PyQuest home dashboard" width="160" />      | <img src="screenshots/chapters.png" alt="PyQuest chapter list" width="160" /> | <img src="screenshots/chapter.png" alt="PyQuest chapter theory page" width="160" /> | <img src="screenshots/playground.png" alt="PyQuest My Python playground" width="160" /> |
|   <img src="screenshots/boss.png" alt="PyQuest boss arena" width="160" />    | <img src="screenshots/profile.png" alt="PyQuest profile and insights" width="160" /> |                                                                               |                                                                                     |                                                                                         |

</div>

---

## Tech stack

| Technology                    | Purpose                                           |
| ----------------------------- | ------------------------------------------------- |
| React 19 + TypeScript 5.7     | UI and type-safe app code                         |
| Vite 6                        | Build tool and dev server                         |
| Framer Motion 12              | Screen, progress and battle animations            |
| Pyodide 0.26.2 + SQLite       | Offline Python 3.12 in WebAssembly                |
| CodeMirror 6                  | Python code editor                                |
| Zustand 5                     | Persisted local app state                         |
| Capacitor 7                   | Android app packaging and native plugins          |
| Service worker + web manifest | Installable, offline-first PWA                    |
| Vitest + Playwright           | Unit tests and mobile/desktop browser smoke tests |
| localStorage                  | On-device progress, settings and snippets         |

---

## Roadmap

See [docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md) for starter tasks with file pointers and acceptance criteria.

- Add translations and more quiz question types.
- Publish signed Android builds from CI.
- Add tablet-specific layouts for the chapter workspace.
- Expand the flashcard deck and add more fix-the-bug exercises.

---

## Source layout

```text
python-learn-app/          # React + TypeScript + Vite app and Capacitor Android project
├── android/               # Native Android project (icons, splash, signing config)
├── e2e/                   # Playwright smoke tests (mobile + desktop)
├── scripts/               # Brand asset export, vendor copy, service worker, APK build
├── src/
│   ├── components/        # Shell, editor, runner, quiz, charts, logo, UI primitives
│   ├── screens/           # Splash, Home, Chapters, ChapterDetail, Playground, Practice, Boss, BossBattle, Study, Profile, Settings, SkillTree
│   ├── data/              # 34 chapters, bosses, game templates, practice, flashcards, glossary
│   ├── store/             # Zustand store + persistence, UI notices
│   ├── styles/            # Design tokens and screen styles
│   └── utils/             # Pyodide runner, backup, certificates, dates, native glue
├── public/                # Icons, manifest, generated Pyodide bundle
├── vendor/                # SQLite package bundled with the offline runner
├── CONTRIBUTING.md
└── README.md              # Source-level docs
docs/
├── GOOD_FIRST_ISSUES.md
└── social-preview.png     # 1280x640 social preview banner
screenshots/               # Real captures from the built app (mobile viewport)
releases/
└── python-learn-app.apk   # Signed Android build
LICENSE
logo.png
README.md
```

See the [source code README](python-learn-app/README.md) for chapters, screens, and architecture notes.

---

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](python-learn-app/CONTRIBUTING.md) and browse [good first issues](docs/GOOD_FIRST_ISSUES.md).

```bash
# Fork the repo on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/pyquest.git
cd pyquest/python-learn-app
npm ci
npm test
npm run dev

# Make a branch, commit, and open a pull request
git checkout -b fix/your-change
```

---

## License

MIT — see [LICENSE](LICENSE).

---

## If this helped, star the repo

If PyQuest helped you learn something or gave you a useful starting point, please give it a ⭐ — it helps other beginners find it.

[Star Tauseef666-ctrl/pyquest](https://github.com/Tauseef666-ctrl/pyquest/stargazers)
