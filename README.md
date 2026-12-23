<div align="center">

<img src="logo.png" alt="PyQuest logo" width="220" />

# PyQuest

**Learn Python by questing — 24 gamified chapters, in-browser execution, and an Android APK.**

[![Download APK](https://img.shields.io/badge/Download-APK-00ff9c?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Tauseef666-ctrl/pyquest/releases/download/v1.0.0/python-learn-app.apk)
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

Open **[tauseef666-ctrl.github.io/pyquest](https://tauseef666-ctrl.github.io/pyquest/)** and start Chapter 0. No account or install needed. The Python runtime (Pyodide) is fetched from jsDelivr the first time you run code.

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

Download the **[APK from release v1.0.0](https://github.com/Tauseef666-ctrl/pyquest/releases/download/v1.0.0/python-learn-app.apk)** (5.6 MB). The release asset is still named `python-learn-app.apk`; enable "Install from unknown sources" if Android asks.

---

## What you can do

- **Work through a full beginner-to-intermediate path** — 24 chapters covering `print()`, variables, operators, strings, control flow, loops, lists, tuples, sets, dictionaries, functions, recursion, error handling, files, modules, OOP, iterators/generators, decorators/closures, comprehensions, regex, JSON/APIs, algorithms, data structures, and a text-adventure capstone.
- **Learn a chapter in several passes** — each chapter has theory pages, worked examples with expected output, coding challenges with hints, a quiz, and a fun task.
- **Run real Python without installing Python** — CodeMirror editor with Pyodide (WebAssembly) execution for chapter challenges, practice challenges, and the Boss Level project. The app itself needs no backend; the Pyodide runtime loads from a CDN on first use.
- **Practise between lessons** — Practice Arena with Random, Timed, Daily, and White-Hat tabs; adaptive random difficulty based on your recent results; and a 10-step Boss Level Arena for building a small game from templates.
- **See your progress** — XP and levels, a daily streak, a badge wall, chapter mastery, 5 terminal themes unlocked with XP, a skill-tree view, and downloadable completion certificates.
- **Export your work** — download your Boss Level project as `boss_project.py`, or save a completion certificate as a PNG.
- **Keep your data on your device** — progress and settings live in `localStorage`; there is no login, ads, or analytics.

---

## Screenshots

<div align="center">

| Splash | Home | Chapters | Chapter |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/splash.png" alt="PyQuest splash screen" width="200" /> | <img src="screenshots/home.png" alt="PyQuest home dashboard" width="200" /> | <img src="screenshots/chapters.png" alt="PyQuest chapter list" width="200" /> | <img src="screenshots/chapter.png" alt="PyQuest chapter theory page" width="200" /> |

</div>

---

## Tech stack

| Technology | Purpose |
|------------|---------|
| React 19 + TypeScript 5.7 | UI and type-safe app code |
| Vite 6 | Build tool and dev server |
| Pyodide 0.26 | Python in the browser via WebAssembly |
| CodeMirror 6 | Python code editor |
| Zustand 5 | Local app state |
| Framer Motion 12 | Screen and UI animations |
| Capacitor 7 | Android packaging dependencies |
| localStorage | On-device progress and settings |

---

## Roadmap

See [docs/GOOD_FIRST_ISSUES.md](docs/GOOD_FIRST_ISSUES.md) for five concrete starter tasks with file pointers and acceptance criteria.

- Add automated checks (typecheck/build and data validation) to CI alongside the Pages deploy.
- Replace the profile's placeholder XP chart with real per-day history.
- Finish wiring challenge feedback: show run output and record completed challenges.
- Make Sound & Haptics settings functional (or remove them until they are).
- Add more accessibility polish, keyboard shortcuts, and translations.
- Publish signed Android builds from CI.

---

## Source layout

```text
python-learn-app/          # React + TypeScript + Vite app (source stays here)
├── src/
│   ├── components/        # Editor, quiz, challenge, nav, effects, Oracle
│   ├── screens/           # Splash, Home, Chapters, ChapterDetail, Practice, Boss, Profile, Settings, SkillTree
│   ├── data/              # 24 chapters, themes, White-Hat challenges
│   ├── store/             # Zustand store + persistence
│   └── utils/             # Pyodide loader, localStorage, certificates
├── public/
├── CONTRIBUTING.md
└── README.md              # Source-level docs
docs/
├── GOOD_FIRST_ISSUES.md
└── social-preview.png     # 1280x640 social preview banner
screenshots/               # Real captures from the built app
releases/
└── python-learn-app.apk   # v1.0.0 Android build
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
