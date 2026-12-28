// Advanced "Mastery Track" chapters 25-29 (indices 24-28).
import type { Chapter } from "./types";

export const ADVANCED_CHAPTERS_A: Chapter[] = [
  {
    id: "testing-debugging",
    index: 24,
    title: "Testing & Debugging",
    xpReward: 150,
    theory: [
      {
        title: "Why Tests Matter",
        content:
          "A test is an executable claim about your code. When you change code later, tests tell you immediately whether you broke something. Python ships with unittest in the standard library, and plain assert statements are enough for quick checks.\n\nGood tests are small, independent and deterministic: one behaviour per test, no shared state, no reliance on the clock or the network. Name tests after the behaviour they protect so a failure reads like a sentence.\n\nThink of tests as a safety net for refactoring. Without them, every change is a gamble; with them, you can rename, split and restructure code with confidence.",
        codeExample: `def slugify(title):
    return title.strip().lower().replace(" ", "-")

assert slugify("  Hello World  ") == "hello-world"
assert slugify("PyQuest") == "pyquest"
print("Slug checks passed")`,
      },
      {
        title: "Writing unittest Test Cases",
        content:
          "unittest organises tests as methods on a TestCase subclass. Every method whose name starts with test_ is run automatically. Use assertEqual, assertTrue, assertIn, assertRaises and friends instead of raw asserts so failures print useful diffs.\n\nTestCase gives each test a fresh instance, so setUp runs before every test and tearDown after it. Use subTest to check many inputs inside one test without stopping at the first failure.\n\nRun tests with python -m unittest discover in a real terminal, or build a suite with TestLoader and TextTestRunner when you need machine-readable results.",
        codeExample: `import unittest

def safe_divide(a, b):
    if b == 0:
        raise ZeroDivisionError("cannot divide by zero")
    return a / b

class TestSafeDivide(unittest.TestCase):
    def test_normal(self):
        self.assertAlmostEqual(safe_divide(9, 3), 3.0)

    def test_zero(self):
        with self.assertRaises(ZeroDivisionError):
            safe_divide(1, 0)

    def test_many(self):
        for a, b, expected in [(4, 2, 2), (9, 3, 3), (5, 2, 2.5)]:
            with self.subTest(a=a, b=b):
                self.assertEqual(safe_divide(a, b), expected)

suite = unittest.TestLoader().loadTestsFromTestCase(TestSafeDivide)
result = unittest.TextTestRunner(verbosity=0).run(suite)
print(result.testsRun, "tests passed:", result.wasSuccessful())`,
      },
      {
        title: "Debugging Like a Pro",
        content:
          "A traceback is a map, not an insult. Read it from the bottom up: the last line names the exception, and the last file/line pair inside your code is usually where things went wrong. Common categories are syntax errors, name errors, type errors, index/key errors and logic errors.\n\nStart with the simplest tool: a temporary print or assert that shows the unexpected value. When you need to pause inside a failing function, call breakpoint() (Python 3.7+) to drop into the interactive pdb debugger and inspect variables with p, n and c.\n\nFor stubborn bugs, shrink the input until the failure is tiny, then write a test that reproduces it before fixing it. That test becomes your guard against the bug returning.",
        codeExample: `import traceback

def ratio(total, count):
    return total / count

try:
    ratio(10, 0)
except ZeroDivisionError:
    last_line = traceback.format_exc().strip().splitlines()[-1]
    print("Caught:", last_line)`,
      },
    ],
    examples: [
      {
        title: "Quick Checks with assert",
        description: "assert raises AssertionError when a condition is false.",
        code: `def is_even(n):
    return n % 2 == 0

assert is_even(4)
assert not is_even(7)
print("2 checks passed")`,
        output: "2 checks passed",
      },
      {
        title: "Running a Test Suite Silently",
        description:
          "Use a StringIO stream so the test runner's summary stays out of your output.",
        code: `import io
import unittest

def apply_discount(price, percent):
    if not 0 <= percent <= 100:
        raise ValueError("percent must be 0-100")
    return round(price * (1 - percent / 100), 2)

class TestDiscount(unittest.TestCase):
    def test_half_off(self):
        self.assertEqual(apply_discount(200, 50), 100.0)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            apply_discount(200, 150)

suite = unittest.TestLoader().loadTestsFromTestCase(TestDiscount)
result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
print(result.testsRun, result.wasSuccessful())`,
        output: "2 True",
      },
      {
        title: "Reading an Exception the Easy Way",
        description:
          "traceback.format_exc() gives the full report; the last line says what went wrong.",
        code: `import traceback

try:
    numbers = [1, 2, 3]
    print(numbers[5])
except IndexError:
    lines = traceback.format_exc().strip().splitlines()
    print("Error type:", lines[-1].split(":")[0])
    print("Message:", lines[-1].split(": ", 1)[1])`,
        output: "Error type: IndexError\nMessage: list index out of range",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a function `average(numbers)` that raises `ValueError` for an empty list. Call it on an empty list inside try/except and print 'ValueError caught', then print the average of [2, 4, 6].",
        starterCode: `def average(numbers):
    # Raise ValueError if numbers is empty, otherwise return the mean
    pass

try:
    average([])
except ValueError:
    print("ValueError caught")

print(average([2, 4, 6]))`,
        expectedOutput: "ValueError caught\n4.0",
        hints: [
          "if not numbers: raise ValueError('empty')",
          "sum(numbers) / len(numbers) returns a float in Python 3",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "The buggy `final_price` should subtract the discount percent from the price. Fix it so all asserts pass, then print 'All checks passed'.",
        starterCode: `def final_price(price, discount_percent):
    return price + price * discount_percent / 100

assert final_price(100, 20) == 80
assert final_price(50, 0) == 50
print("All checks passed")`,
        expectedOutput: "All checks passed",
        hints: [
          "The buggy version adds the discount instead of subtracting it",
          "price * (1 - discount_percent / 100)",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Debug this recursive `factorial`: it has an off-by-one base case. Fix it and print factorial(0) through factorial(5) separated by spaces.",
        starterCode: `def factorial(n):
    if n == 0:
        return 0   # bug: what should 0! be?
    return n * factorial(n - 1)

print(*[factorial(i) for i in range(6)])`,
        expectedOutput: "1 1 2 6 24 120",
        hints: ["0! is 1 by definition", "Change the base case to return 1"],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which unittest method checks that a block of code raises a specific exception?",
        options: ["assertEqual", "assertRaises", "assertTrue", "assertIn"],
        answer: "assertRaises",
        explanation:
          "assertRaises (usually with a with statement) fails the test unless the expected exception is raised.",
      },
      {
        type: "code-output",
        question: "What happens when this code runs?",
        code: `assert 2 + 2 == 5\nprint("done")`,
        options: [
          "AssertionError is raised and nothing is printed",
          "It prints done",
          "It prints False",
          "SyntaxError",
        ],
        answer: "AssertionError is raised and nothing is printed",
        explanation:
          "A failed assert raises AssertionError immediately, so execution stops before print.",
      },
      {
        type: "fill-blank",
        question:
          "Which built-in function drops you into the pdb debugger (Python 3.7+)? Type the function name with parentheses.",
        answer: "breakpoint()",
        explanation:
          "breakpoint() is the standard way to pause execution and inspect variables in pdb.",
      },
    ],
    funTask: {
      title: "Test-Driven FizzBuzz",
      description:
        "Write tests before the implementation. Your tests should describe every rule, then the implementation should make them pass.",
      instructions: [
        "Write a `fizzbuzz(n)` function returning 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, 'FizzBuzz' for both, else the number as a string.",
        "Create a `unittest.TestCase` with at least four test methods covering each rule.",
        "Run the suite with TextTestRunner(stream=io.StringIO(), verbosity=0).",
        "Print 'All tests passed' only when result.wasSuccessful() is True and all 4 tests ran.",
      ],
      starterCode: `import io
import unittest

def fizzbuzz(n):
    # TODO: implement
    return str(n)

class TestFizzBuzz(unittest.TestCase):
    # TODO: add 4 tests
    pass

# Run the suite and print the result`,
      expectedBehavior:
        "Prints 'All tests passed' when your suite has at least 4 passing tests.",
      hint: "Use self.assertEqual(fizzbuzz(15), 'FizzBuzz') and similar one-line assertions.",
    },
  },
  {
    id: "project-structure",
    index: 25,
    title: "Project Structure, venv & pip",
    xpReward: 150,
    theory: [
      {
        title: "From Script to Project",
        content:
          "A single .py file is fine for experiments, but real projects grow. The standard layout puts importable code in a package folder with an __init__.py, keeps tests in a separate tests/ folder, and keeps project metadata in pyproject.toml.\n\nPackages are folders of modules. Importing app.utils.helpers loads utils/helpers.py relative to the app package. A module run directly has __name__ == '__main__'; imported modules have their own name. That single check lets one file work both as a library and as a script.\n\nKeep business logic in functions that return values, and keep input/print/CLI parsing at the edges. That makes the logic testable without mocking the whole world.",
        codeExample: `# mypkg/
# ├── __init__.py
# ├── cli.py        <- if __name__ == "__main__": main()
# └── utils.py
# tests/test_utils.py
# pyproject.toml
# README.md

def main():
    print("Running as a script")

if __name__ == "__main__":
    main()`,
      },
      {
        title: "Virtual Environments & pip",
        content:
          "Every project should own its dependencies. python -m venv .venv creates an isolated environment in a folder next to your code. Activate it with source .venv/bin/activate (macOS/Linux) or .venv\\Scripts\\activate (Windows), then install packages with pip.\n\npip freeze > requirements.txt captures exact versions for reproducible installs with pip install -r requirements.txt. For libraries, declare dependencies in pyproject.toml instead and install your own project in editable mode with pip install -e .\n\nNever commit .venv/, __pycache__/, .env files or credentials — add them to .gitignore. Keep secrets in environment variables.",
        codeExample: `# Typical terminal session (not executed in PyQuest):
# python -m venv .venv
# source .venv/bin/activate
# pip install requests pytest
# pip freeze > requirements.txt
# python -m pip install -r requirements.txt

spec = "requests==2.32.3\\npytest>=8.0\\n"
for line in spec.strip().splitlines():
    name, version = line.split("==") if "==" in line else (line, "any")
    print(f"{name} pinned={version}")`,
      },
      {
        title: "Main Guards & Imports",
        content:
          "Use absolute imports inside packages: from mypkg.utils import slugify. Avoid sys.path hacks in application code — install the package or run modules with python -m mypkg.cli.\n\nA main guard keeps side effects out of imports. If a module prints or parses arguments at import time, every tool that imports it inherits that behaviour, including tests.\n\nConfiguration belongs in environment variables (os.environ.get) with safe defaults, never hard-coded tokens. A good rule: code reads config once at startup and passes plain values down.",
        codeExample: `import os

def get_config():
    return {
        "debug": os.environ.get("APP_DEBUG", "0") == "1",
        "db": os.environ.get("DATABASE_URL", "sqlite:///local.db"),
    }

print(get_config())`,
      },
    ],
    examples: [
      {
        title: "Reading a requirements file",
        description: "Parse pinned and unpinned requirements into a summary.",
        code: `text = """requests==2.32.3
rich>=13.0
pytest==8.3.2"""

pinned, floating = [], []
for raw in text.splitlines():
    line = raw.strip()
    if not line or line.startswith("#"):
        continue
    if "==" in line:
        pinned.append(line.split("==")[0])
    else:
        floating.append(line.split(">=")[0])

print("pinned:", pinned)
print("floating:", floating)`,
        output: "pinned: ['requests', 'pytest']\nfloating: ['rich']",
      },
      {
        title: "The Main Guard",
        description: "main() only runs when this file is executed directly.",
        code: `def main():
    print("Starting the quest CLI")

if __name__ == "__main__":
    main()`,
        output: "Starting the quest CLI",
      },
      {
        title: "Scaffolding a Package with pathlib",
        description:
          "pathlib can create folders and files for a new project skeleton.",
        code: `from pathlib import Path

root = Path("/tmp/pyquest_pkg_demo")
files = {
    "mypkg/__init__.py": "",
    "mypkg/cli.py": "def main():\\n    print('hi')\\n",
    "tests/test_cli.py": "",
    "pyproject.toml": "[project]\\nname = 'mypkg'\\n",
}
for rel, content in files.items():
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content)

print(sorted(str(p.relative_to(root)) for p in root.rglob("*") if p.is_file()))`,
        output:
          "['mypkg/__init__.py', 'mypkg/cli.py', 'pyproject.toml', 'tests/test_cli.py']",
      },
    ],
    challenges: [
      {
        prompt:
          "Write `pinned_packages(text)` that returns the lowercase names of requirements pinned with `==`, ignoring lines without `==`. Print the result for the sample text.",
        starterCode: `text = """Requests==2.32.3
rich>=13.0
pytest==8.3.2
click"""

def pinned_packages(text):
    # Return lowercase package names that use ==
    pass

print("\\n".join(pinned_packages(text)))`,
        expectedOutput: "requests\npytest",
        hints: [
          "Split each line on '=='",
          "Only keep lines that contain '==' and are not empty",
          "Lowercase the package name with .strip().lower()",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create the folders `/tmp/questpkg/app` and `/tmp/questpkg/app/utils` with pathlib, write an empty `__init__.py` inside `app/utils`, then print the file names inside `app/utils`.",
        starterCode: `from pathlib import Path

# Create the folders and __init__.py, then print the file names in app/utils`,
        expectedOutput: "['__init__.py']",
        hints: [
          "Path('/tmp/questpkg/app/utils').mkdir(parents=True, exist_ok=True)",
          "(folder / '__init__.py').write_text('')",
          "print([p.name for p in folder.iterdir() if p.is_file()])",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write `activate_path(env, os_name)` that returns `<env>/Scripts/activate` for 'windows' and `<env>/bin/activate` for anything else. Print the result for env '.venv' on both platforms.",
        starterCode: `def activate_path(env, os_name):
    # Return the activation script path
    pass

print(activate_path(".venv", "windows"))
print(activate_path(".venv", "posix"))`,
        expectedOutput: ".venv/Scripts/activate\n.venv/bin/activate",
        hints: [
          "Use an if/else on os_name",
          "Use forward slashes so the output is consistent everywhere",
        ],
        difficulty: "easy",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does `python -m venv .venv` do?",
        options: [
          "Installs the latest Python version",
          "Creates an isolated virtual environment in .venv",
          "Runs the project's tests",
          "Deletes cached packages",
        ],
        answer: "Creates an isolated virtual environment in .venv",
        explanation:
          "venv creates a project-local folder with its own interpreter links and site-packages.",
      },
      {
        type: "code-output",
        question: "What does this print?",
        code: `def main():\n    print("run")\n\nif __name__ == "__my_name__":\n    main()`,
        options: ["run", "Nothing", "__main__", "ImportError"],
        answer: "Nothing",
        explanation:
          "The guard compares __name__ to '__my_name__', which is never true, so main() is never called.",
      },
      {
        type: "mcq",
        question:
          "Which file lists exact package versions for reproducible installs?",
        options: ["README.md", "requirements.txt", "LICENSE", "main.py"],
        answer: "requirements.txt",
        explanation:
          "pip freeze > requirements.txt captures exact versions, and pip install -r restores them.",
      },
    ],
    funTask: {
      title: "Project Blueprint Generator",
      description:
        "Write a function that prints a clean project tree for any package name, then call it for 'quest'.",
      instructions: [
        "Write `blueprint(name)` that builds a list of paths: pyproject.toml, README.md, .gitignore, `<name>/__init__.py`, `<name>/cli.py`, `<name>/core.py`, `tests/test_core.py`.",
        "Indent nested files under `<name>/` and `tests/` by two spaces, and files at the root with no indent.",
        "Print `<name>/` first, then every entry sorted so folders come before their contents.",
        "Call blueprint('quest').",
      ],
      starterCode: `def blueprint(name):
    # Build and print the project tree
    pass

blueprint("quest")`,
      expectedBehavior:
        "Prints a tree with pyproject.toml, README.md, .gitignore, quest/ (with __init__.py, cli.py, core.py) and tests/test_core.py.",
      hint: "Store nested paths as tuples like (2, name + '/__init__.py') and sort by path depth.",
    },
  },
  {
    id: "type-hints",
    index: 26,
    title: "Type Hints & Modern Python",
    xpReward: 160,
    theory: [
      {
        title: "Type Hints Basics",
        content:
          "Type hints document what a function expects and returns. Python does not enforce them at runtime, but editors, mypy and pyright use them to catch bugs before you run anything.\n\nUse built-in generics: list[int], dict[str, float], tuple[int, str]. For values that may be missing use X | None (Python 3.10+). A function with no return value is annotated -> None.\n\nHints are especially valuable at module boundaries: public functions, data models and API payloads. Inside a ten-line helper they can be inferred, so add them where they clarify a contract.",
        codeExample: `def average(scores: list[float]) -> float | None:
    if not scores:
        return None
    return sum(scores) / len(scores)

print(average([80, 90, 100]))
print(average([]))`,
      },
      {
        title: "Dataclasses",
        content:
          "The dataclasses module writes the boring parts of a data class for you: __init__, __repr__ and __eq__. Declare fields with annotations, give defaults, and add behaviour with regular methods.\n\nUse field(default_factory=list) for mutable defaults. frozen=True makes instances immutable and hashable, order=True enables sorting, and __post_init__ validates or derives values after construction.\n\nDataclasses replace hand-written boilerplate classes for records like users, items and config. For full validation of untrusted input, combine them with explicit checks in __post_init__.",
        codeExample: `from dataclasses import dataclass, field

@dataclass
class Item:
    name: str
    price: float
    qty: int = 1
    tags: list[str] = field(default_factory=list)

    def total(self) -> float:
        return round(self.price * self.qty, 2)

item = Item("Keyboard", 49.9, 2, ["usb"])
print(item)
print(item.total())`,
      },
      {
        title: "Typing Power Tools",
        content:
          "TypedDict describes dictionary shapes such as JSON payloads. Literal restricts a value to specific options. Protocol defines structural interfaces: any class with the right methods satisfies it, without inheritance.\n\nTypeVar and Generic let you write reusable containers while keeping element types. Modern Python also brings smaller quality-of-life upgrades: the walrus operator :=, match/case statements and f-string debug specifiers like f'{value=}'.\n\nPrefer simple hints first. If a hint needs three levels of nesting, it is usually a sign that a dataclass or TypedDict would make the code clearer.",
        codeExample: `from typing import Literal, TypedDict, Protocol

class UserDict(TypedDict):
    id: int
    name: str
    role: Literal["student", "mentor"]

class Named(Protocol):
    name: str

def greet(entity: Named) -> str:
    return f"Hello, {entity.name}!"

print(greet(UserDict(id=1, name="Ada", role="mentor")))
if (count := 3) > 2:
    print(f"{count=}")`,
      },
    ],
    examples: [
      {
        title: "Typed Function Signature",
        description:
          "Annotations are available at runtime through __annotations__.",
        code: `def total_price(prices: list[float], tax: float = 0.0) -> float:
    return round(sum(prices) * (1 + tax), 2)

print(total_price([10.0, 20.0], tax=0.1))
print(total_price.__annotations__["tax"])`,
        output: "33.0\n<class 'float'>",
      },
      {
        title: "A Dataclass with Behaviour",
        description:
          "Methods and validation in __post_init__ keep the record honest.",
        code: `from dataclasses import dataclass

@dataclass
class Player:
    name: str
    hp: int = 100

    def __post_init__(self):
        if self.hp < 0:
            raise ValueError("hp cannot be negative")

    def damage(self, amount: int) -> None:
        self.hp = max(0, self.hp - amount)

p = Player("Ada")
p.damage(30)
print(p)
print(p == Player("Ada", 70))

try:
    Player("Ghost", -5)
except ValueError as err:
    print("Rejected:", err)`,
        output:
          "Player(name='Ada', hp=70)\nTrue\nRejected: hp cannot be negative",
      },
      {
        title: "Protocols Enable Duck Typing",
        description:
          "Any object with a speak() method works, no base class required.",
        code: `from typing import Protocol

class Speaker(Protocol):
    def speak(self) -> str: ...

class Robot:
    def speak(self) -> str:
        return "beep"

class Cat:
    def speak(self) -> str:
        return "meow"

def chorus(voices: list[Speaker]) -> str:
    return ", ".join(v.speak() for v in voices)

print(chorus([Robot(), Cat()]))`,
        output: "beep, meow",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a dataclass `Book` with title (str), pages (int, default 100) and tags (list[str], default empty using field(default_factory=list)). Create `Book('Python', 350)` and print `f\"{b.title} has {b.pages} pages and {len(b.tags)} tags\"`.",
        starterCode: `from dataclasses import dataclass, field

# Define Book here

b = Book("Python", 350)
print(f"{b.title} has {b.pages} pages and {len(b.tags)} tags")`,
        expectedOutput: "Python has 350 pages and 0 tags",
        hints: [
          "Decorate the class with @dataclass",
          "tags: list[str] = field(default_factory=list)",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write `summarize(scores: dict[str, int]) -> tuple[int, float]` that returns the total and the average rounded to 1 decimal place. Print both values for {'a': 10, 'b': 20, 'c': 30} separated by a space.",
        starterCode: `def summarize(scores: dict[str, int]) -> tuple[int, float]:
    # Return (total, average)
    pass

total, avg = summarize({"a": 10, "b": 20, "c": 30})
print(total, avg)`,
        expectedOutput: "60 20.0",
        hints: [
          "total = sum(scores.values())",
          "round(total / len(scores), 1)",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a generic function `first(items: list) -> object | None` using TypeVar so it returns the first element or None when empty. Print first([3, 1, 2]), first(['a']) and first([]).",
        starterCode: `from typing import TypeVar

T = TypeVar("T")

def first(items: list[T]) -> T | None:
    # Return the first item or None
    pass

print(first([3, 1, 2]), first(["a"]), first([]))`,
        expectedOutput: "3 a None",
        hints: ["if not items: return None", "return items[0]"],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does the @dataclass decorator generate automatically?",
        options: [
          "A database table",
          "__init__, __repr__ and __eq__",
          "A command-line interface",
          "Runtime type enforcement",
        ],
        answer: "__init__, __repr__ and __eq__",
        explanation:
          "dataclass writes the constructor, a readable repr and equality comparison from the annotated fields.",
      },
      {
        type: "code-output",
        question: "What does this code print?",
        code: `def double(x: int) -> int:\n    return x * 2\n\nprint(double("ab"))`,
        options: ["abab", "TypeError", "4", "None"],
        answer: "abab",
        explanation:
          "Type hints are not enforced at runtime; 'ab' * 2 is 'abab'.",
      },
      {
        type: "fill-blank",
        question:
          "Complete the union type hint for an optional name: `def greet(name: str | ______) -> str:`",
        answer: "None",
        explanation: "str | None means the value can be a string or None.",
      },
    ],
    funTask: {
      title: "Typed Todo Model",
      description:
        "Build a small, fully typed todo list with dataclasses and print a summary report.",
      instructions: [
        "Define a frozen dataclass `Task` with title (str), priority (int, default 2) and done (bool, default False).",
        "Define a class `TodoList` holding tasks in a list, with `add(title, priority=2)` and `complete(title)` methods; complete returns True if a task was found and replaced.",
        "Add a `summary()` method returning lines like `[ ] Write tests (p2)` or `[x] Ship app (p1)`.",
        "Add three tasks, complete one, and print each summary line followed by `Done: 1/3`.",
      ],
      starterCode: `from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Task:
    title: str
    priority: int = 2
    done: bool = False

class TodoList:
    def __init__(self) -> None:
        self.tasks: list[Task] = []

    # TODO: add, complete, summary

todo = TodoList()
# Add tasks, complete one, print summary`,
      expectedBehavior:
        "Prints one checkbox line per task with its priority, then the completion count.",
      hint: "Because Task is frozen, use dataclasses.replace(task, done=True) to create the completed copy.",
    },
  },
  {
    id: "standard-library",
    index: 27,
    title: "Python Standard Library Tour",
    xpReward: 160,
    theory: [
      {
        title: "collections in Action",
        content:
          "collections ships high-performance containers that cover most everyday data shaping. Counter tallies items, defaultdict provides a default for missing keys (no more KeyError boilerplate), deque is a double-ended queue with O(1) appends and pops on both sides, and namedtuple makes lightweight tuple records.\n\nReach for Counter when counting, defaultdict when grouping, deque when implementing queues or sliding windows, and namedtuple for readable return values before you need a full class.\n\nThese types keep code shorter and faster than hand-written dict logic, and they are part of the standard library, so they work everywhere Python runs.",
        codeExample: `from collections import Counter, defaultdict, deque

words = "the cat the hat the end".split()
print(Counter(words).most_common(2))

groups = defaultdict(list)
for word in words:
    groups[len(word)].append(word)
print(dict(groups))

queue = deque([1, 2, 3])
queue.appendleft(0)
print(queue.popleft(), list(queue))`,
      },
      {
        title: "itertools & functools",
        content:
          "itertools builds lazy iterators that compose well: chain flattens, groupby groups adjacent items, combinations and permutations generate orderings, product makes a cartesian product, and accumulate computes running totals.\n\nfunctools.lru_cache (or cache in 3.9+) memoises pure functions with a single decorator. reduce folds a sequence into one value, partial pre-fills arguments, and wraps preserves a decorated function's metadata.\n\nBoth modules reward fluency: a few lines replace nested loops and manual bookkeeping. Use them on large or infinite sequences because iterators produce items only as needed.",
        codeExample: `from itertools import accumulate, chain, combinations
from functools import lru_cache

print(list(accumulate([1, 2, 3, 4])))
print(list(chain([1, 2], ["a", "b"])))
print(list(combinations("ABC", 2)))

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))`,
      },
      {
        title: "pathlib, datetime & friends",
        content:
          "pathlib replaces os.path string juggling with Path objects: / joins segments, .exists(), .mkdir(parents=True), .glob(), .read_text() and .write_text() handle the common cases.\n\ndatetime works with dates, times, time zones and durations. Use datetime.strptime to parse, timedelta to do arithmetic, and strftime to format. Store timestamps in UTC and convert to local time only for display.\n\nThe rest of the toolbox is one import away: random (seed it for reproducible tests), math, statistics, json, re and hashlib. Knowing what exists is half of writing less code.",
        codeExample: `from datetime import datetime, timedelta
from pathlib import Path

start = datetime(2026, 1, 1)
due = start + timedelta(days=10)
print(due.strftime("%Y-%m-%d %A"))

path = Path("/tmp/pyquest_demo/greet.txt")
path.parent.mkdir(parents=True, exist_ok=True)
path.write_text("hello")
print(path.name, path.read_text(), path.stat().st_size)`,
      },
    ],
    examples: [
      {
        title: "Counting with Counter",
        description: "Tally characters and pick the most common ones.",
        code: `from collections import Counter

counts = Counter("abracadabra")
print(counts.most_common(2))
print(counts["z"])`,
        output: "[('a', 5), ('b', 2)]\n0",
      },
      {
        title: "Running Totals with accumulate",
        description: "accumulate turns [2, 3, 4] into running sums [2, 5, 9].",
        code: `from itertools import accumulate

print(list(accumulate([2, 3, 4])))
print(list(accumulate([2, 3, 4], lambda a, b: a * b)))`,
        output: "[2, 5, 9]\n[2, 6, 24]",
      },
      {
        title: "Date Arithmetic",
        description: "strptime parses, timedelta adds, strftime formats.",
        code: `from datetime import datetime, timedelta

start = datetime.strptime("2026-01-01", "%Y-%m-%d")
due = start + timedelta(days=10)
print(due.strftime("%Y-%m-%d"))
print(due.strftime("%A"))`,
        output: "2026-01-11\nSunday",
      },
    ],
    challenges: [
      {
        prompt:
          "Use collections.Counter to count the letters in 'mississippi'. Print the two most common letters as 'letter:count' on separate lines, breaking ties alphabetically.",
        starterCode: `from collections import Counter

counts = Counter("mississippi")
# Sort by count descending, then letter ascending; print the top two`,
        expectedOutput: "i:4\ns:4",
        hints: [
          "sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:2]",
          "Print f'{letter}:{count}' for each pair",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Use itertools.combinations to print every 2-item pair from ['A', 'B', 'C'] joined by '-', one per line.",
        starterCode: `from itertools import combinations

items = ["A", "B", "C"]
# Print each pair joined by '-'`,
        expectedOutput: "A-B\nA-C\nB-C",
        hints: ["for pair in combinations(items, 2):", "print('-'.join(pair))"],
        difficulty: "easy",
      },
      {
        prompt:
          "Use functools.lru_cache on a recursive fibonacci function. Print fib(30) and whether the cache recorded any hits, separated by a space.",
        starterCode: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    # Fix the recursion
    pass

print(fib(30), fib.cache_info().hits > 0)`,
        expectedOutput: "832040 True",
        hints: [
          "if n < 2: return n",
          "return fib(n - 1) + fib(n - 2)",
          "cache_info().hits counts cache hits after the call",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which collections class is a queue with fast O(1) appends and pops on both ends?",
        options: ["Counter", "defaultdict", "deque", "namedtuple"],
        answer: "deque",
        explanation:
          "deque supports append, appendleft, pop and popleft in constant time.",
      },
      {
        type: "code-output",
        question: "What does this code print?",
        code: `from itertools import accumulate\nprint(list(accumulate([2, 3, 4])))`,
        options: ["[2, 5, 9]", "[2, 3, 4]", "[2, 6, 24]", "[9]"],
        answer: "[2, 5, 9]",
        explanation:
          "accumulate adds by default, producing the running totals 2, 2+3, 2+3+4.",
      },
      {
        type: "fill-blank",
        question:
          "Which functools decorator caches a function's return values? Type just the decorator name without the @ sign.",
        answer: "lru_cache",
        explanation:
          "functools.lru_cache (and functools.cache) memoise results for repeated arguments.",
      },
    ],
    funTask: {
      title: "Log Level Analyzer",
      description:
        "Parse a list of log lines with Counter and defaultdict and print a compact report.",
      instructions: [
        "Given the log lines list below (already provided), count how many lines belong to each level: INFO, WARN, ERROR. Ignore malformed lines without ':'.",
        "Use defaultdict(list) to collect the messages for each level.",
        "Print `LEVEL count` lines in the order INFO, WARN, ERROR, then print `ERROR first: <first error message>` (or 'none').",
      ],
      starterCode: `from collections import Counter, defaultdict

logs = [
    "INFO: server started",
    "WARN: low memory",
    "ERROR: disk full",
    "INFO: request served",
    "bad line",
    "ERROR: retry failed",
]

counts = Counter()
messages = defaultdict(list)
# TODO: parse and print the report`,
      expectedBehavior:
        "Prints counts for INFO, WARN and ERROR plus the first error message.",
      hint: "Split each line with line.split(':', 1) and strip the parts; skip lines that raise ValueError on unpacking.",
    },
  },
  {
    id: "sqlite-databases",
    index: 28,
    title: "SQLite & Databases",
    xpReward: 170,
    theory: [
      {
        title: "Why SQLite",
        content:
          "SQLite is a complete SQL database stored in a single file (or in memory). The sqlite3 module is in the standard library, so Python programs can persist structured data with zero setup — perfect for local apps, caches, prototypes and offline tools.\n\nThe workflow is always the same: connect, execute SQL, commit, close. Use ':memory:' for scratch databases in tests. Row objects (conn.row_factory = sqlite3.Row) let you access columns by name.\n\nTables are created with CREATE TABLE IF NOT EXISTS, and every table needs a primary key. Define columns with the right affinity: INTEGER, REAL, TEXT, BLOB.",
        codeExample: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("""
    CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        rating REAL DEFAULT 0
    )
""")
conn.execute("INSERT INTO books (title, rating) VALUES (?, ?)", ("Python 101", 4.8))
conn.commit()
print(conn.execute("SELECT id, title, rating FROM books").fetchall())
conn.close()`,
      },
      {
        title: "CRUD & Parameterized Queries",
        content:
          "Never paste user input into SQL strings — that is how SQL injection happens. Use placeholders (?) and pass values as a tuple to execute, or executemany for batches. The driver escapes values for you.\n\nINSERT returns a cursor whose lastrowid is the new primary key; UPDATE and DELETE expose rowcount. Wrap multi-statement changes in a transaction with with conn: so they either all succeed or all roll back.\n\nFor updates and deletes, always include a WHERE clause — an accidental UPDATE without WHERE rewrites the whole table.",
        codeExample: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT)")
with conn:
    cur = conn.execute("INSERT INTO notes (body) VALUES (?)", ("learn sqlite",))
    print("inserted id:", cur.lastrowid)
    conn.executemany("INSERT INTO notes (body) VALUES (?)", [("a",), ("b",)])

cur = conn.execute("UPDATE notes SET body = ? WHERE id = ?", ("learn SQL well", 1))
print("updated rows:", cur.rowcount)
cur = conn.execute("DELETE FROM notes WHERE body = ?", ("a",))
print("deleted rows:", cur.rowcount)
print(conn.execute("SELECT COUNT(*) FROM notes").fetchone()[0])`,
      },
      {
        title: "Joins & Aggregation",
        content:
          "Relational databases keep each fact in one place. Users have id and name; orders reference users with a user_id foreign key. JOIN combines them, and GROUP BY with aggregate functions (COUNT, SUM, AVG, MAX) produces summaries.\n\nCreate indexes on columns you filter or join by when tables grow. Always ORDER BY when output order matters, and LIMIT when you only need a few rows.\n\nBefore you reach for an ORM, write the SQL first. Seeing the queries makes performance and correctness obvious, and sqlite3 works the same way in tests and production files.",
        codeExample: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.executescript("""
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, total REAL);
    INSERT INTO users (name) VALUES ('Ada'), ('Grace');
    INSERT INTO orders (user_id, total) VALUES (1, 40), (1, 60), (2, 25);
""")
rows = conn.execute("""
    SELECT users.name, COUNT(orders.id) AS orders, SUM(orders.total) AS spent
    FROM users JOIN orders ON orders.user_id = users.id
    GROUP BY users.id ORDER BY spent DESC
""").fetchall()
for name, count, spent in rows:
    print(f"{name}: {count} orders, \${spent:.2f}")`,
      },
    ],
    examples: [
      {
        title: "Insert and Query Rows",
        description: "A minimal in-memory table with parameterized inserts.",
        code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE scores (name TEXT, points INTEGER)")
conn.executemany(
    "INSERT INTO scores (name, points) VALUES (?, ?)",
    [("Ada", 90), ("Bob", 72), ("Cyd", 85)],
)

for name, points in conn.execute("SELECT name, points FROM scores ORDER BY points DESC"):
    print(name, points)`,
        output: "Ada 90\nCyd 85\nBob 72",
      },
      {
        title: "Row Access by Column Name",
        description: "sqlite3.Row lets you read columns by key.",
        code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)")
conn.execute("INSERT INTO users (name) VALUES (?)", ("Grace",))
row = conn.execute("SELECT id, name FROM users WHERE name = ?", ("Grace",)).fetchone()
print(row["id"], row["name"], dict(row))`,
        output: "1 Grace {'id': 1, 'name': 'Grace'}",
      },
      {
        title: "Aggregation with GROUP BY",
        description: "Sum amounts per category and sort by the total.",
        code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE sales (product TEXT, amount INTEGER)")
conn.executemany(
    "INSERT INTO sales (product, amount) VALUES (?, ?)",
    [("book", 30), ("pen", 10), ("book", 20), ("mug", 15), ("pen", 5)],
)

rows = conn.execute(
    "SELECT product, SUM(amount) AS total FROM sales GROUP BY product ORDER BY total DESC, product ASC"
).fetchall()
print(rows)`,
        output: "[('book', 50), ('mug', 15), ('pen', 15)]",
      },
    ],
    challenges: [
      {
        prompt:
          "Create an in-memory table `books(id INTEGER PRIMARY KEY, title TEXT, rating REAL)`, insert the three books from the starter data, then print the titles with rating >= 4 ordered by rating from highest to lowest.",
        starterCode: `import sqlite3

books = [("Clean Code", 4.7), ("Python Crash Course", 4.2), ("Draft Notes", 3.1)]

conn = sqlite3.connect(":memory:")
# Create the table, insert the books, and print qualifying titles`,
        expectedOutput: "Clean Code\nPython Crash Course",
        hints: [
          "conn.execute('CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, rating REAL)')",
          "conn.executemany('INSERT INTO books (title, rating) VALUES (?, ?)', books)",
          "SELECT title FROM books WHERE rating >= 4 ORDER BY rating DESC",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write `get_or_create_user(conn, name)` that returns the id of an existing user with that name, or inserts a new row and returns its id. Call it with 'ada' twice and print the returned ids and the total row count, separated by spaces.",
        starterCode: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT UNIQUE)")

def get_or_create_user(conn, name):
    # Parameterized lookup, then insert if missing
    pass

first = get_or_create_user(conn, "ada")
second = get_or_create_user(conn, "ada")
total = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
print(first, second, total)`,
        expectedOutput: "1 1 1",
        hints: [
          "row = conn.execute('SELECT id FROM users WHERE name = ?', (name,)).fetchone()",
          "If row is None, insert and return cur.lastrowid",
          "Pass parameters as a tuple: (name,) — the trailing comma matters",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Using the sales table in the starter code, print `product:total` for each product ordered by total from highest to lowest, then product name A-Z for ties.",
        starterCode: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE sales (product TEXT, amount INTEGER)")
conn.executemany(
    "INSERT INTO sales (product, amount) VALUES (?, ?)",
    [("book", 30), ("pen", 10), ("book", 20), ("mug", 15), ("pen", 5)],
)

# Print product:total lines`,
        expectedOutput: "book:50\nmug:15\npen:15",
        hints: [
          "SELECT product, SUM(amount) AS total FROM sales GROUP BY product",
          "ORDER BY total DESC, product ASC",
          "print(f'{product}:{total}')",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which placeholder does sqlite3 use for parameterized queries?",
        options: ["?", "%s", ":nameonly", "{}"],
        answer: "?",
        explanation:
          "sqlite3 uses ? (qmark style) by default; named placeholders like :name are also supported.",
      },
      {
        type: "code-output",
        question: "What does this code print?",
        code: `import sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE t (x INTEGER)")\ncur = conn.execute("INSERT INTO t VALUES (1)")\nprint(cur.lastrowid)`,
        options: ["1", "0", "None", "Error"],
        answer: "1",
        explanation:
          "The first row inserted into an INTEGER PRIMARY KEY table gets rowid 1, exposed as cursor.lastrowid.",
      },
      {
        type: "spot-bug",
        question: "What is the security problem with this query?",
        code: `name = input("Name: ")\nconn.execute(f"SELECT * FROM users WHERE name = '{name}'")`,
        options: [
          "SELECT cannot use WHERE",
          "User input is interpolated into SQL, allowing SQL injection",
          "execute does not accept strings",
          "Missing commit()",
        ],
        answer: "User input is interpolated into SQL, allowing SQL injection",
        explanation:
          "Use parameterized queries: conn.execute('SELECT * FROM users WHERE name = ?', (name,)).",
      },
    ],
    funTask: {
      title: "Contact Book with SQLite",
      description:
        "Build a tiny persistent contact book using parameterized SQL and print search results.",
      instructions: [
        "Create an in-memory table contacts(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE).",
        "Write add_contact(conn, name, email) that ignores duplicates safely (INSERT OR IGNORE) and returns rowcount.",
        "Write find_contacts(conn, term) returning rows where name contains term (case-insensitive LIKE), ordered by name.",
        "Add Ada, Grace, Alan and a duplicate Ada; print the insert counts, then print 'name <email>' for contacts matching 'a'.",
      ],
      starterCode: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE contacts (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE)")

def add_contact(conn, name, email):
    # Return the number of inserted rows (0 for a duplicate)
    pass

def find_contacts(conn, term):
    # Return list of (name, email) matching term, ordered by name
    pass

# Add contacts, print counts and matches`,
      expectedBehavior:
        "Prints insert counts as 1, 1, 1, 0 and lists Ada, Alan and Grace with their emails in alphabetical order.",
      hint: "Use INSERT OR IGNORE and WHERE name LIKE ? with f'%{term}%' as the parameter (still parameterized!).",
    },
  },
];
