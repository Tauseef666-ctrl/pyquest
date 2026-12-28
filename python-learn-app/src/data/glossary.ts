// Searchable glossary of Python terms used across the curriculum.
import type { GlossaryTerm } from "./types";

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "Argument",
    definition: "A value passed into a function when it is called.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "Arithmetic operator",
    definition:
      "Symbols like +, -, *, /, //, % and ** that compute with numbers.",
    chapterId: "all-operators",
    topic: "operators",
  },
  {
    term: "Assert",
    definition:
      "A statement that raises AssertionError if a condition is false; used for quick tests.",
    chapterId: "testing-debugging",
    topic: "testing",
  },
  {
    term: "Attribute",
    definition:
      "A value or method stored on an object, accessed with dot notation.",
    chapterId: "oop-i",
    topic: "oop",
  },
  {
    term: "Base case",
    definition:
      "The condition where a recursive function stops calling itself.",
    chapterId: "recursion",
    topic: "recursion",
  },
  {
    term: "Boolean",
    definition: "A type with only two values: True and False.",
    chapterId: "variables-data-types",
    topic: "types",
  },
  {
    term: "Breakpoint",
    definition:
      "A pause point where a debugger lets you inspect running code; call breakpoint() in Python 3.7+.",
    chapterId: "testing-debugging",
    topic: "debugging",
  },
  {
    term: "Byte string",
    definition:
      "An immutable sequence of bytes written with a b prefix, used for binary data.",
    chapterId: "file-handling",
    topic: "files",
  },
  {
    term: "Class",
    definition:
      "A blueprint that defines the attributes and methods of objects.",
    chapterId: "oop-i",
    topic: "oop",
  },
  {
    term: "Closure",
    definition:
      "A nested function that remembers variables from its enclosing scope.",
    chapterId: "decorators-closures",
    topic: "functions",
  },
  {
    term: "Comprehension",
    definition:
      "A compact expression that builds a list, set or dict from an iterable.",
    chapterId: "comprehensions-deep-dive",
    topic: "pythonic",
  },
  {
    term: "Context manager",
    definition:
      "An object used with 'with' that sets up and cleans up resources automatically.",
    chapterId: "file-handling",
    topic: "files",
  },
  {
    term: "Coroutine",
    definition:
      "A function declared with async def that can pause at await points; run it in an event loop.",
    chapterId: "async-concurrency",
    topic: "async",
  },
  {
    term: "CSV",
    definition:
      "Comma-separated values, a plain-text table format read with the csv module.",
    chapterId: "data-analysis",
    topic: "data",
  },
  {
    term: "Dataclass",
    definition:
      "A class decorator that generates __init__, __repr__ and __eq__ from annotated fields.",
    chapterId: "type-hints",
    topic: "typing",
  },
  {
    term: "Decorator",
    definition:
      "A function that wraps another function to add behaviour, applied with @name.",
    chapterId: "decorators-closures",
    topic: "pythonic",
  },
  {
    term: "Default argument",
    definition: "A parameter value used when the caller does not supply one.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "Dict",
    definition: "A mutable mapping of unique keys to values.",
    chapterId: "dictionaries",
    topic: "collections",
  },
  {
    term: "Docstring",
    definition:
      "A string literal as the first statement of a function, class or module documenting it.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "Duck typing",
    definition:
      "Using an object based on the methods it has rather than its class.",
    chapterId: "oop-ii",
    topic: "oop",
  },
  {
    term: "Dunder method",
    definition:
      "A special method with double underscores, like __init__ or __len__, that hooks into Python syntax.",
    chapterId: "oop-ii",
    topic: "oop",
  },
  {
    term: "Exception",
    definition:
      "An error object raised when something goes wrong; handled with try/except.",
    chapterId: "error-handling",
    topic: "errors",
  },
  {
    term: "f-string",
    definition:
      "A formatted string literal prefixed with f that embeds expressions in braces.",
    chapterId: "strings-text-manipulation",
    topic: "strings",
  },
  {
    term: "Generator",
    definition:
      "A function that yields values lazily, pausing after each yield.",
    chapterId: "iterators-generators",
    topic: "pythonic",
  },
  {
    term: "Global interpreter lock (GIL)",
    definition:
      "A CPython lock that allows only one thread to execute Python bytecode at a time.",
    chapterId: "async-concurrency",
    topic: "concurrency",
  },
  {
    term: "Immutable",
    definition:
      "An object whose value cannot change after creation, like str, tuple and frozenset.",
    chapterId: "tuples-sets",
    topic: "collections",
  },
  {
    term: "Index",
    definition: "The integer position of an item in a sequence, starting at 0.",
    chapterId: "lists",
    topic: "collections",
  },
  {
    term: "Iterable",
    definition:
      "Any object that can be looped over, such as a list, string or generator.",
    chapterId: "iterators-generators",
    topic: "pythonic",
  },
  {
    term: "JSON",
    definition:
      "A text format for structured data parsed with json.loads and produced with json.dumps.",
    chapterId: "working-with-apis-json",
    topic: "apis",
  },
  {
    term: "KeyError",
    definition:
      "The exception raised when a missing key is looked up in a dict.",
    chapterId: "dictionaries",
    topic: "errors",
  },
  {
    term: "Lambda",
    definition:
      "A small anonymous function written as lambda args: expression.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "List",
    definition: "An ordered, mutable sequence written with square brackets.",
    chapterId: "lists",
    topic: "collections",
  },
  {
    term: "List comprehension",
    definition:
      "A one-line expression that builds a list, optionally filtering and nesting loops.",
    chapterId: "comprehensions-deep-dive",
    topic: "pythonic",
  },
  {
    term: "Main guard",
    definition:
      "if __name__ == '__main__' that runs code only when the module is executed directly.",
    chapterId: "project-structure",
    topic: "tooling",
  },
  {
    term: "Memoisation",
    definition:
      "Caching a function's results for repeated inputs, as with functools.lru_cache.",
    chapterId: "standard-library",
    topic: "stdlib",
  },
  {
    term: "Method",
    definition:
      "A function defined inside a class that receives the instance as self.",
    chapterId: "oop-i",
    topic: "oop",
  },
  {
    term: "Module",
    definition: "A .py file whose definitions can be imported by other code.",
    chapterId: "modules-packages",
    topic: "modules",
  },
  {
    term: "Mutable",
    definition:
      "An object whose value can be changed in place, like list, dict and set.",
    chapterId: "tuples-sets",
    topic: "collections",
  },
  {
    term: "None",
    definition: "The special value representing the absence of a value.",
    chapterId: "variables-data-types",
    topic: "types",
  },
  {
    term: "Parameter",
    definition:
      "A named variable in a function definition that receives an argument.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "Path",
    definition:
      "A pathlib object representing a filesystem location, supporting / joining and file methods.",
    chapterId: "standard-library",
    topic: "stdlib",
  },
  {
    term: "Pyodide",
    definition:
      "A WebAssembly build of CPython that lets Python run entirely inside the browser.",
    chapterId: "welcome-to-terminal",
    topic: "tooling",
  },
  {
    term: "Recursion",
    definition:
      "A technique where a function calls itself on smaller inputs until a base case.",
    chapterId: "recursion",
    topic: "recursion",
  },
  {
    term: "Regex",
    definition:
      "A regular expression pattern used with the re module to match and extract text.",
    chapterId: "regular-expressions",
    topic: "regex",
  },
  {
    term: "Return value",
    definition: "The value a function sends back to its caller with return.",
    chapterId: "functions",
    topic: "functions",
  },
  {
    term: "Set",
    definition: "An unordered collection of unique, hashable values.",
    chapterId: "tuples-sets",
    topic: "collections",
  },
  {
    term: "Slice",
    definition: "A substring or sublist selected with start:stop:step syntax.",
    chapterId: "lists",
    topic: "collections",
  },
  {
    term: "SQL injection",
    definition:
      "An attack where untrusted input is interpolated into SQL; prevented with parameterized queries.",
    chapterId: "sqlite-databases",
    topic: "databases",
  },
  {
    term: "SQLite",
    definition:
      "A file-based SQL database engine built into Python's standard library via sqlite3.",
    chapterId: "sqlite-databases",
    topic: "databases",
  },
  {
    term: "Stack",
    definition:
      "A last-in, first-out data structure with push and pop operations.",
    chapterId: "data-structures",
    topic: "algorithms",
  },
  {
    term: "Standard library",
    definition:
      "The modules bundled with Python, such as math, json, pathlib and sqlite3.",
    chapterId: "modules-packages",
    topic: "modules",
  },
  {
    term: "String",
    definition: "An immutable sequence of Unicode characters.",
    chapterId: "strings-text-manipulation",
    topic: "strings",
  },
  {
    term: "Syntax error",
    definition:
      "An error raised before execution when code breaks Python's grammar.",
    chapterId: "error-handling",
    topic: "errors",
  },
  {
    term: "Test case",
    definition: "A single scenario that checks one behaviour of your code.",
    chapterId: "testing-debugging",
    topic: "testing",
  },
  {
    term: "Traceback",
    definition:
      "The report showing the chain of calls that led to an exception.",
    chapterId: "error-handling",
    topic: "errors",
  },
  {
    term: "Tuple",
    definition: "An ordered, immutable sequence often used for fixed records.",
    chapterId: "tuples-sets",
    topic: "collections",
  },
  {
    term: "Type hint",
    definition:
      "An annotation such as x: int that documents expected types for tools and readers.",
    chapterId: "type-hints",
    topic: "typing",
  },
  {
    term: "Variable",
    definition: "A name bound to a value in memory.",
    chapterId: "variables-data-types",
    topic: "types",
  },
  {
    term: "Virtual environment",
    definition:
      "An isolated folder of Python packages created with python -m venv.",
    chapterId: "project-structure",
    topic: "tooling",
  },
  {
    term: "Walrus operator",
    definition: "The := operator that assigns a value inside an expression.",
    chapterId: "type-hints",
    topic: "pythonic",
  },
];

export function searchGlossary(query: string): GlossaryTerm[] {
  const q = query.trim().toLowerCase();
  if (!q) return GLOSSARY;
  return GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(q) ||
      g.definition.toLowerCase().includes(q) ||
      g.topic.includes(q),
  );
}
