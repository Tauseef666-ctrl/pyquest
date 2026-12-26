<div align="center">

<img src="logo.png" alt="PyQuest logo" width="220" />

# PyQuest

**Learn Python by questing — 24 gamified chapters, a real in-app Python workspace, and an Android APK.**

[![Download APK](https://img.shields.io/badge/Download-APK-00ff9c?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Tauseef666-ctrl/pyquest/releases/latest)
[![Run in browser](https://img.shields.io/badge/Run_in_browser-Live_demo-39d6ff?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tauseef666-ctrl.github.io/pyquest/)
[![Report bug](https://img.shields.io/badge/Report_a_bug-GitHub_Issues-ff4444?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tauseef666-ctrl/pyquest/issues/new)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FFBD33?style=flat-square&logo=python&logoColor=white)](https://pyodide.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Tauseef666-ctrl/pyquest?style=flat-square&color=yellow)](https://github.com/Tauseef666-ctrl/pyquest/stargazers)
[![Issues](https://img.shields.io/github/issues/Tauseef666-ctrl/pyquest?style=flat-square&color=red)](https://github.com/Tauseef666-ctrl/pyquest/issues)
[![Downloads](https://img.shields.io/github/downloads/Tauseef666-ctrl/pyquest/total?style=flat-square&color=brightgreen)](https://github.com/Tauseef666-ctrl/pyquest/releases)

</div>

---

## Who it's for

- **Absolute beginners** who want guided lessons, hands-on challenges, and quick wins instead of passive videos.
- **Phone-first learners** who want to practise Python on Android or in a browser without installing Python.
- **Teachers and study groups** looking for a self-contained, no-account practice app.
- **Contributors** who want a compact React + TypeScript + Pyodide codebase to learn from and improve.

---

## 60-second quickstart

### Run it in the browser

Open **[tauseef666-ctrl.github.io/pyquest](https://tauseef666-ctrl.github.io/pyquest/)** and start Chapter 1. No account or install needed. The Python runtime (Pyodide) is fetched from jsDelivr the first time you run code.

### Run it locally

Requires Node.js 18+.

```bash
git clone https://github.com/Tauseef666-ctrl/pyquest.git
cd pyquest/python-learn-app
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Install on Android

Download the latest **[APK from Releases](https://github.com/Tauseef666-ctrl/pyquest/releases/latest)**. Enable "Install from unknown sources" if Android asks.

---

## What you can do

- **Work through a full beginner-to-intermediate path** — 24 chapters covering `print()`, variables, operators, strings, control flow, loops, lists, tuples, sets, dictionaries, functions, recursion, error handling, files, modules, OOP, iterators/generators, decorators/closures, comprehensions, regex, JSON/APIs, algorithms, data structures, and a text-adventure capstone.
- **Learn a chapter in several passes** — each chapter has theory pages, worked examples with expected output, coding challenges with hints, a quiz, and a fun task.
- **Write your own code in My Python** — a dedicated mobile-friendly playground where you can start from example snippets, run real Python with Pyodide, save your own snippets on-device, and export any program as a `.py` file.
- **Run real Python without installing Python** — CodeMirror editor with Pyodide (WebAssembly) execution for chapter challenges, practice challenges, the Boss Level project, and My Python. The app needs no backend; the Pyodide runtime loads from a CDN on first use.
- **Practise between lessons** — Practice Arena with Random, Timed, Daily, and White-Hat tabs; adaptive random difficulty based on your recent results; and a 10-step Boss Level Arena for building a small game from templates.
- **See your progress** — XP and levels, a daily streak, a real 7-day XP chart, a 28-day activity calendar, a badge wall, chapter mastery, 5 terminal themes unlocked with XP, a skill-tree view, and downloadable completion certificates.
- **Built for Android first** — bottom tab bar with safe-area padding, 44px touch targets, responsive sidebar on wider screens, skip-to-content link, keyboard focus rings, optional sound and haptic feedback, and a dark terminal-inspired design.
- **Export your work** — download Boss Level projects or My Python programs as `.py`, and save completion certificates as PNG.
- **Keep your data on your device** — progress, settings, My Python drafts and snippets live in `localStorage`; there is no login, ads, or analytics.

---

## Screenshots

<div align="center">

|                                    Splash                                    |                                    Home                                     |                                   Chapters                                    |                                       Chapter                                       |                                        My Python                                        |
| :--------------------------------------------------------------------------: | :-------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
| <img src="screenshots/splash.png" alt="PyQuest splash screen" width="160" /> | <img src="screenshots/home.png" alt="PyQuest home dashboard" width="160" /> | <img src="screenshots/chapters.png" alt="PyQuest chapter list" width="160" /> | <img src="screenshots/chapter.png" alt="PyQuest chapter theory page" width="160" /> | <img src="screenshots/playground.png" alt="PyQuest My Python playground" width="160" /> |

</div>

---

## Tech stack

| Technology                | Purpose                                   |
| ------------------------- | ----------------------------------------- |
| React 19 + TypeScript 5.7 | UI and type-safe app code                 |
| Vite 6                    | Build tool and dev server                 |
| Pyodide 0.26              | Python in the browser via WebAssembly     |
| CodeMirror 6              | Python code editor                        |
| Zustand 5                 | Local app state                           |
| Capacitor 7               | Android packaging dependencies            |
| Web Audio + Vibration API | Optional sound and haptic feedback        |
| localStorage              | On-device progress, settings and snippets |

---

## Roadmap

See [docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md) for five concrete starter tasks with file pointers and acceptance criteria.

- Add automated checks (typecheck/build and data validation) to CI alongside the Pages deploy.
- Add a Ctrl/Cmd+Enter run shortcut in the code editor.
- Add JSON backup/restore for My Python snippets.
- Add an installable PWA manifest and offline app shell.
- Add translations and more quiz question types.
- Publish signed Android builds from CI.

---

## Source layout

```text
python-learn-app/          # React + TypeScript + Vite app (source stays here)
├── src/
│   ├── components/        # Shell, nav, editor, quiz, challenge, icons, skill tree
│   ├── screens/           # Splash, Home, Chapters, ChapterDetail, Playground, Practice, Boss, Profile, Settings, SkillTreeMapScreen
│   ├── data/              # 24 chapters, themes, White-Hat challenges
│   ├── store/             # Zustand store + persistence
│   └── utils/             # Pyodide loader, localStorage, feedback, certificates, dates
├── public/
├── CONTRIBUTING.md
└── README.md              # Source-level docs
docs/
├── GOOD_FIRST_ISSUES.md
└── social-preview.png     # 1280x640 social preview banner
screenshots/               # Real captures from the built app (mobile viewport)
releases/
└── python-learn-app.apk   # Android build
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
