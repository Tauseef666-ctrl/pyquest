<div align="center">

<img src="../logo.png" alt="PyQuest logo" width="180" />

# PyQuest

### An Interactive Python Learning Platform for Beginners

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FFBD33?style=flat-square&logo=python&logoColor=white)](https://pyodide.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Tauseef666-ctrl/pyquest?style=flat-square&color=yellow)](https://github.com/Tauseef666-ctrl/pyquest/stargazers)
[![Issues](https://img.shields.io/github/issues/Tauseef666-ctrl/pyquest?style=flat-square&color=red)](https://github.com/Tauseef666-ctrl/pyquest/issues)

---

**Learn Python by questing — right from your phone or browser.**

No server. No ads. No account needed. Just you, your device, and Python.

[Getting Started](#-getting-started) • [Features](#-features) • [Chapters](#-chapters) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## About

**PyQuest** is an interactive learning app for Python beginners. It combines structured lessons, hands-on coding exercises, quizzes, and a mobile-first dark terminal interface — plus a personal **My Python** workspace for writing and running your own code. Progress and settings are stored on-device, with no login required.

- **No backend** — the web app is static files; Python runs in the browser via Pyodide (WebAssembly)
- Works on **Android** (APK in [Releases](https://github.com/Tauseef666-ctrl/pyquest/releases)) and **any modern browser**
- **Local progress** — saved in `localStorage` on your device
- **Android-first UX** — bottom tab bar, safe-area padding, 44px targets, responsive sidebar, optional sound and haptic feedback

> The Python runtime (Pyodide) is loaded from jsDelivr the first time you run code, so that first run needs internet access.

---

## Features

### Core Learning

- **24 structured chapters** covering Python from `print()` to OOP, APIs, data structures, and a capstone project
- **Real code execution** — run Python snippets in the browser via Pyodide, with output, errors and run time shown inline
- **Interactive challenges** with starter code, hints, and a code editor
- **Quizzes** — multiple choice, fill-in-the-blank, predict-the-output, and spot-the-bug questions
- **Fun Tasks** — mini-projects per chapter (Mad-Libs, Caesar cipher, and more)

### My Python Workspace

- **Personal playground** — open the My Python tab to write and run any Python code on your phone
- **Starter examples** — Hello, Fibonacci, list comprehension, class and FizzBuzz templates
- **Saved snippets** — keep up to 20 snippets on-device; your current draft is saved automatically
- **Export `.py`** — download the program in the editor as a Python file

### Gamification

- **XP & Leveling System** — earn XP from theory, quizzes, challenges, fun tasks, and Boss levels
- **Daily Streak** — tracked when you visit Home each day
- **Badge Wall** — 12 badge definitions shown in Profile
- **Boss Level Arena** — 10-step guided game-building project with starter templates and `.py` export
- **Progress insights** — real 7-day XP chart, 28-day activity calendar and chapter mastery tiles

### Other Features

- **Skill Tree Map** — visual graph or list view of the chapter path
- **White-Hat Practice Track** — cybersecurity-themed Python challenges
- **Unlockable Terminal Skins** — 5 themes unlocked at XP milestones
- **Completion Certificates** — downloadable PNG certificates
- **Adaptive practice difficulty** — Random practice picks difficulty from your last results
- **Sound & haptics** — optional Web Audio chime and vibration feedback on correct answers and completions

### Practice Arena

- **Random** — challenges from all chapters, with adaptive difficulty
- **Timed** — 5-minute countdown
- **Daily** — one deterministic challenge per day
- **White-Hat** — security-themed challenges

---

## Chapters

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
| 20  | APIs & JSON                 | Working with JSON data                               |
| 21  | Algorithmic Thinking        | Sorting, searching, complexity                       |
| 22  | Data Structures             | Stacks, queues, linked lists                         |
| 23  | Mini Projects Capstone      | Text adventure engine                                |

---

## Screenshots

<div align="center">

|                                     Splash                                      |                                      Home                                      |                                     Chapters                                     |                                        Chapter                                         |                                         My Python                                          |
| :-----------------------------------------------------------------------------: | :----------------------------------------------------------------------------: | :------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: |
| <img src="../screenshots/splash.png" alt="PyQuest splash screen" width="160" /> | <img src="../screenshots/home.png" alt="PyQuest home dashboard" width="160" /> | <img src="../screenshots/chapters.png" alt="PyQuest chapter list" width="160" /> | <img src="../screenshots/chapter.png" alt="PyQuest chapter theory page" width="160" /> | <img src="../screenshots/playground.png" alt="PyQuest My Python playground" width="160" /> |

</div>

---

## Tech Stack

| Technology                | Purpose                              |
| ------------------------- | ------------------------------------ |
| React 19                  | UI framework                         |
| TypeScript 5.7            | Type-safe development                |
| Vite 6                    | Build tool & dev server              |
| Capacitor 7               | Android packaging dependencies       |
| Pyodide 0.26              | In-browser Python execution          |
| Zustand 5                 | State management                     |
| CodeMirror 6              | Code editor with syntax highlighting |
| Web Audio + Vibration API | Optional sound and haptic feedback   |
| localStorage              | Local data persistence               |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [npm](https://www.npmjs.com/)

### Web (Browser)

```bash
# Clone the repository
git clone https://github.com/Tauseef666-ctrl/pyquest.git

# Navigate to the app folder
cd pyquest/python-learn-app

# Install dependencies
npm ci

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The GitHub Pages demo is built with `PYQUEST_BASE=/pyquest/` and deployed by `.github/workflows/pages.yml`.

### Android

The latest APK is attached to the [GitHub releases](https://github.com/Tauseef666-ctrl/pyquest/releases/latest). The native Android project is not stored in this repo; Capacitor dependencies and scripts (`npm run cap:sync`, `npm run cap:open`) are included for rebuilding once an `android/` platform is added locally.

---

## Project Structure

```text
python-learn-app/
├── public/
│   └── logo.png
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── BottomNav.tsx
│   │   ├── ChallengeCard.tsx
│   │   ├── CodeEditor.tsx
│   │   ├── ConfettiBurst.tsx
│   │   ├── FunTaskCard.tsx
│   │   ├── Icon.tsx
│   │   ├── PageHeader.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── Shell.tsx
│   │   ├── SkillTreeMap.tsx
│   │   ├── TerminalText.tsx
│   │   └── nav.ts
│   ├── screens/            # App screens
│   │   ├── Splash.tsx
│   │   ├── Home.tsx
│   │   ├── Chapters.tsx
│   │   ├── ChapterDetail.tsx
│   │   ├── Playground.tsx
│   │   ├── Practice.tsx
│   │   ├── Boss.tsx
│   │   ├── Profile.tsx
│   │   ├── Settings.tsx
│   │   └── SkillTreeMapScreen.tsx
│   ├── data/               # Chapter content, themes, White-Hat data
│   │   ├── chapters.ts
│   │   ├── themes.ts
│   │   └── whitehatChallenges.ts
│   ├── store/              # State management
│   │   └── appStore.ts
│   ├── utils/              # Utilities
│   │   ├── certificate.ts
│   │   ├── chapters.ts
│   │   ├── date.ts
│   │   ├── db.ts
│   │   ├── feedback.ts
│   │   └── pyodide.ts
│   ├── App.tsx
│   ├── index.css           # Design system and responsive styles
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) and [good first issues](../docs/GOOD_FIRST_ISSUES.md).

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Ideas for Contributions

- Add new chapters or exercises
- Improve animations and UI
- Add more quiz question types
- Translate to other languages
- Fix bugs or typos

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [Pyodide](https://pyodide.org/) — Python in the browser via WebAssembly
- [Capacitor](https://capacitorjs.com/) — Cross-platform native runtime
- [CodeMirror](https://codemirror.net/) — Extensible code editor
- [Zustand](https://zustand-demo.pmnd.rs/) — Bear necessities for state management

---

<div align="center">

**PyQuest — because everyone deserves to learn to code.**

If this helped you learn Python, consider giving it a ⭐

</div>
