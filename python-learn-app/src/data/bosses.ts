// Boss battles: one after each block of five chapters, plus the Game Maker finale.
import type { Boss } from "./types";
import { CHAPTERS } from "./chapters";

function ids(from: number, to: number): string[] {
  return CHAPTERS.slice(from, to + 1).map((c) => c.id);
}

export const BOSSES: Boss[] = [
  {
    id: "syntax-sentinel",
    order: 1,
    name: "Syntax Sentinel",
    epithet: "Guardian of the First Gate",
    moduleId: "foundations",
    icon: "shield",
    brief:
      "Prove you can print, compute, shape text and branch before the gate opens.",
    lore: "It has stood at the entrance since the first print('Hello, World!'). It speaks only in exact output.",
    requiresChapters: ids(0, 4),
    stages: [
      {
        id: "warm-up",
        title: "Awaken the Gate",
        brief: "Print the word Ready using a single print call.",
        kind: "code",
        starterCode: `# Print the battle cry\nprint("Not ready")`,
        expectedOutput: "Ready",
        hints: ["Replace the text inside print() with exactly Ready."],
        xp: 60,
      },
      {
        id: "mirror",
        title: "Mirror the Word",
        brief:
          "Reverse the string 'sentinel' with slicing and print it in uppercase.",
        kind: "code",
        starterCode: `word = "sentinel"\n# Reverse it and print uppercase`,
        expectedOutput: "LENITNES",
        hints: [
          "word[::-1] reverses a string.",
          "Call .upper() on the reversed string.",
        ],
        xp: 70,
      },
      {
        id: "shield",
        title: "Read the Shield",
        brief:
          "Write shield_status(hp): 'stable' when hp > 50, 'warning' when hp > 0, otherwise 'down'. Print the result for 80, 30 and 0 separated by spaces.",
        kind: "code",
        starterCode: `def shield_status(hp):\n    # Return stable / warning / down\n    pass\n\nprint(shield_status(80), shield_status(30), shield_status(0))`,
        expectedOutput: "stable warning down",
        hints: [
          "Use if / elif / else in order.",
          "Check hp > 50 first, then hp > 0.",
        ],
        xp: 80,
      },
      {
        id: "palindrome",
        title: "Final Cipher",
        brief:
          "A word opens the gate only if it reads the same backwards. Set ok = word == word[::-1] and print 'Palindrome unlocked' when ok is True, otherwise 'Locked'.",
        kind: "code",
        starterCode: `word = "level"\n# Check the palindrome and print the right message`,
        expectedOutput: "Palindrome unlocked",
        hints: [
          "if word == word[::-1]:",
          "Print the exact phrase inside the if.",
        ],
        xp: 90,
      },
    ],
    rewardXP: 300,
    badgeId: "boss-syntax-sentinel",
  },
  {
    id: "loop-leviathan",
    order: 2,
    name: "Loop Leviathan",
    epithet: "Devourer of Repetition",
    moduleId: "data-functions",
    icon: "repeat",
    brief: "Tame loops, lists and functions to drain the whirlpool.",
    lore: "Legends say it once ran an infinite loop so long the sun forgot to set. Break its cycle.",
    requiresChapters: ids(5, 9),
    stages: [
      {
        id: "sum",
        title: "Tally the Depths",
        brief:
          "Use a for loop to add the numbers 1 through 10 and print the total.",
        kind: "code",
        starterCode: `total = 0\n# Loop from 1 to 10 and print the total`,
        expectedOutput: "55",
        hints: ["for n in range(1, 11):", "total += n then print(total)."],
        xp: 70,
      },
      {
        id: "squares",
        title: "Scales of Squares",
        brief:
          "Build a list of the squares of every even number from 1 to 10 using a list comprehension, then print it.",
        kind: "code",
        starterCode: `# Even squares from 1..10\nprint([])`,
        expectedOutput: "[4, 16, 36, 64, 100]",
        hints: ["[n * n for n in range(1, 11) if n % 2 == 0]"],
        xp: 80,
      },
      {
        id: "vowels",
        title: "Voice of the Deep",
        brief:
          "Write count_vowels(text) that counts a, e, i, o, u (case-insensitive) and print it for 'leviathan'.",
        kind: "code",
        starterCode: `def count_vowels(text):\n    # Count vowels in text\n    pass\n\nprint(count_vowels("leviathan"))`,
        expectedOutput: "4",
        hints: ["return sum(1 for ch in text.lower() if ch in 'aeiou')"],
        xp: 90,
      },
      {
        id: "reverse-words",
        title: "Break the Cycle",
        brief:
          "Reverse each word in the phrase while keeping word order, using a comprehension or loop, then print the result.",
        kind: "code",
        starterCode: `phrase = "the loop leviathan rises"\n# Reverse every word, keep the order\nprint(...)`,
        expectedOutput: "eht pool nahtiavel sehsir",
        hints: ["' '.join(word[::-1] for word in phrase.split())"],
        xp: 100,
      },
    ],
    rewardXP: 400,
    badgeId: "boss-loop-leviathan",
  },
  {
    id: "object-overlord",
    order: 3,
    name: "Object Overlord",
    epithet: "Architect of Broken Things",
    moduleId: "errors-oop",
    icon: "layers",
    brief:
      "Handle errors, model data and keep your balance against the Overlord.",
    lore: "It throws exceptions for sport. Catch them, raise your own and build something that survives.",
    requiresChapters: ids(10, 14),
    stages: [
      {
        id: "safe-int",
        title: "Catch the Fall",
        brief:
          "Write safe_int(text) that returns int(text), or -1 when conversion fails. Print safe_int('42') and safe_int('abc') on separate lines.",
        kind: "code",
        starterCode: `def safe_int(text):\n    # try/except ValueError\n    pass\n\nprint(safe_int("42"))\nprint(safe_int("abc"))`,
        expectedOutput: "42\n-1",
        hints: ["try: return int(text)", "except ValueError: return -1"],
        xp: 80,
      },
      {
        id: "vault",
        title: "The Vault",
        brief:
          "Create class Vault with balance (start 50), deposit(amount) and withdraw(amount). withdraw raises ValueError('Insufficient funds') if amount > balance. Deposit 25, try to withdraw 100 (print the error message), withdraw 30, print the final balance.",
        kind: "code",
        starterCode: `class Vault:\n    def __init__(self, balance):\n        self.balance = balance\n\n    # deposit and withdraw\n\nv = Vault(50)\n# Run the transactions and print the results`,
        expectedOutput: "Insufficient funds\n45",
        hints: [
          "if amount > self.balance: raise ValueError('Insufficient funds')",
          "Wrap v.withdraw(100) in try/except ValueError as err and print(err).",
        ],
        xp: 100,
      },
      {
        id: "group",
        title: "Party of Minions",
        brief:
          "Group the words in the sentence by their length using a dict (word -> length), then print the dict.",
        kind: "code",
        starterCode: `sentence = "overlord of objects"\n# Build {word: len(word)} and print it`,
        expectedOutput: "{'overlord': 8, 'of': 2, 'objects': 7}",
        hints: ["{word: len(word) for word in sentence.split()}"],
        xp: 90,
      },
      {
        id: "treasure-parser",
        title: "Parse the Loot",
        brief:
          "Split the loot string by commas, convert each entry to int inside try/except ValueError, ignore bad entries, then print '<count> valid, total <sum>'.",
        kind: "code",
        starterCode: `raw = "5, x, 7, 10"\n# Parse valid ints and print the summary`,
        expectedOutput: "3 valid, total 22",
        hints: [
          "values = [] and loop over raw.split(',').",
          "try: values.append(int(part)) except ValueError: pass",
        ],
        xp: 100,
      },
    ],
    rewardXP: 500,
    badgeId: "boss-object-overlord",
  },
  {
    id: "protocol-phantom",
    order: 4,
    name: "Protocol Phantom",
    epithet: "Weaver of Silent Signals",
    moduleId: "pythonic",
    icon: "sparkles",
    brief: "Bend functions, generators and patterns to expose the Phantom.",
    lore: "It exists only as an expression — lazy, wrapped and matched. Think in pipelines, not loops.",
    requiresChapters: ids(15, 19),
    stages: [
      {
        id: "countdown",
        title: "Countdown Generator",
        brief:
          "Write a generator countdown(n) that yields n down to 1. Print list(countdown(4)).",
        kind: "code",
        starterCode: `def countdown(n):\n    # yield numbers from n down to 1\n    pass\n\nprint(list(countdown(4)))`,
        expectedOutput: "[4, 3, 2, 1]",
        hints: [
          "while n >= 1: yield n; n -= 1",
          "or for i in range(n, 0, -1): yield i",
        ],
        xp: 90,
      },
      {
        id: "shout",
        title: "Shouting Decorator",
        brief:
          "Write a decorator shout that uppercases the wrapped function's string result, use it on greet(name) returning f'hello {name}', and print greet('phantom').",
        kind: "code",
        starterCode: `from functools import wraps\n\ndef shout(fn):\n    # Return a wrapper that uppercases fn's result\n    pass\n\n@shout\ndef greet(name):\n    return f"hello {name}"\n\nprint(greet("phantom"))`,
        expectedOutput: "HELLO PHANTOM",
        hints: [
          "def wrapper(*args, **kwargs): return fn(*args, **kwargs).upper()",
          "return wrapper",
        ],
        xp: 110,
      },
      {
        id: "word-lengths",
        title: "Whisper Map",
        brief:
          "Using a dictionary comprehension, build {word: len(word)} for ['ghost', 'code'] and print it.",
        kind: "code",
        starterCode: `words = ["ghost", "code"]\n# Dict comprehension and print`,
        expectedOutput: "{'ghost': 5, 'code': 4}",
        hints: ["print({word: len(word) for word in words})"],
        xp: 80,
      },
      {
        id: "numbers",
        title: "Extract the Signal",
        brief:
          "Use re.findall to extract every number from the text, then print ' '.join of the matches.",
        kind: "code",
        starterCode: `import re\ntext = "protocol 7 phantom 42"\n# findall numbers and print them separated by spaces`,
        expectedOutput: "7 42",
        hints: [
          "numbers = re.findall(r'\\d+', text)",
          "print(' '.join(numbers))",
        ],
        xp: 100,
      },
    ],
    rewardXP: 600,
    badgeId: "boss-protocol-phantom",
  },
  {
    id: "game-maker",
    order: 5,
    name: "The Game Maker",
    epithet: "Final Boss of the Capstone",
    moduleId: "capstone",
    icon: "gamepad",
    brief:
      "Three trials of algorithm, simulation and data, then build a complete Python game.",
    lore: "It built the arena you have been training in. Now it wants to see what you can build.",
    requiresChapters: ids(20, 23),
    stages: [
      {
        id: "leaderboard",
        title: "Trial I — Leaderboard",
        brief:
          "Write leaderboard(scores) that returns the top three scores sorted highest first. Print them joined by ', ' for [80, 95, 70, 60, 88].",
        kind: "code",
        starterCode: `scores = [80, 95, 70, 60, 88]\n\ndef leaderboard(scores):\n    # Return the top 3, highest first\n    pass\n\nprint(", ".join(str(s) for s in leaderboard(scores)))`,
        expectedOutput: "95, 88, 80",
        hints: ["sorted(scores, reverse=True)[:3]"],
        xp: 120,
      },
      {
        id: "grid-walk",
        title: "Trial II — Grid Walk",
        brief:
          "A player starts at (0, 0). R/L/D/U move one step on x/y. Track the path with a list, apply the moves in 'RRDLL', and print the final position as '(x, y)'.",
        kind: "code",
        starterCode: `moves = "RRDLL"\nx, y = 0, 0\n# Apply moves and print (x, y)`,
        expectedOutput: "(1, 1)",
        hints: [
          "if move == 'R': x += 1 elif move == 'L': x -= 1",
          "U increments y, D decrements y (or vice versa — be consistent).",
        ],
        xp: 130,
      },
      {
        id: "high-scores",
        title: "Trial III — High Score API",
        brief:
          "Parse the JSON payload, find the player with the highest score and print 'name: score'.",
        kind: "code",
        starterCode: `import json\n\npayload = '{"players": [{"name": "Ada", "score": 120}, {"name": "Bob", "score": 150}]}'\ndata = json.loads(payload)\n# Find the top player and print name: score`,
        expectedOutput: "Bob: 150",
        hints: [
          "top = max(data['players'], key=lambda p: p['score'])",
          "print(f\"{top['name']}: {top['score']}\")",
        ],
        xp: 150,
      },
      {
        id: "final-game",
        title: "Final Stage — Build Your Game",
        brief:
          "Pick a template, make it yours, run it without errors, then tick every rubric item to defeat the Game Maker.",
        kind: "project",
        starterCode: "",
        hints: [
          "Start from a template and add scoring, difficulty and input validation.",
          "Run the project first (input() prompts can be answered from the stdin box).",
        ],
        xp: 400,
      },
    ],
    rewardXP: 1000,
    badgeId: "boss-game-maker",
  },
];

export const BOSS_UNLOCK_HP = 100;
export const BOSS_STAGE_DAMAGE = 25;

export function getBossById(id: string): Boss | undefined {
  return BOSSES.find((b) => b.id === id);
}

export function isBossUnlocked(
  boss: Boss,
  progress: {
    chapters: Record<
      string,
      {
        theoryRead: number[];
        challengesDone: string[];
        quizPassed: boolean;
        funTaskDone: boolean;
        recapRead: boolean;
        quizBest: number;
        examplesViewed: number[];
        xpEarned: number;
      }
    >;
  },
): boolean {
  return boss.requiresChapters.every((id) => {
    const cp = progress.chapters[id];
    if (!cp) return false;
    return (
      cp.theoryRead.length > 0 &&
      cp.challengesDone.length > 0 &&
      cp.quizPassed &&
      cp.funTaskDone
    );
  });
}

export function bossBadgeMeta(boss: Boss) {
  return {
    id: boss.badgeId,
    name: `${boss.name} Slayer`,
    description: `Defeated ${boss.name} — ${boss.epithet}.`,
    icon: boss.icon,
  };
}
