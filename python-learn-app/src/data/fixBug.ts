// "Fix the bug" practice items. Every buggyCode should fail and fixedHint shows the fix.
import type { FixBugItem } from "./types";

export const FIX_BUG_ITEMS: FixBugItem[] = [
  {
    id: "fb-average",
    kind: "fixbug",
    chapterId: "functions",
    topic: "functions",
    difficulty: "easy",
    title: "Average of a list",
    prompt:
      "average() should return the mean of a list of numbers, but it fails on non-empty lists.",
    buggyCode: `def average(numbers):\n    total = 0\n    for n in numbers:\n        total += n\n    return total / len(numbers) + 1\n\nprint(average([2, 4, 6]))`,
    expectedOutput: "4.0",
    hint: "Remove the + 1 from the return expression.",
    explanation:
      "total / len(numbers) is already the mean. The stray + 1 shifted every result by one.",
  },
  {
    id: "fb-range",
    kind: "fixbug",
    chapterId: "loops",
    topic: "loops",
    difficulty: "easy",
    title: "Count to five",
    prompt:
      "This loop should print 1 through 5 on separate lines, but it stops early.",
    buggyCode: `for n in range(1, 5):\n    print(n)`,
    expectedOutput: "1\n2\n3\n4\n5",
    hint: "range() excludes its stop value.",
    explanation: "range(1, 5) stops at 4. Use range(1, 6) to include 5.",
  },
  {
    id: "fb-mutable-default",
    kind: "fixbug",
    chapterId: "functions",
    topic: "functions",
    difficulty: "medium",
    title: "Shared shopping cart",
    prompt:
      "Each new cart should start empty, but the second cart unexpectedly contains milk.",
    buggyCode: `def add_item(item, cart=[]):\n    cart.append(item)\n    return cart\n\nprint(add_item("milk"))\nprint(add_item("bread"))`,
    expectedOutput: "['milk']\n['bread']",
    hint: "Use None as the default and create a new list inside the function.",
    explanation:
      "Default arguments are evaluated once. cart=None plus if cart is None: cart = [] gives each call a fresh list.",
  },
  {
    id: "fb-dict-key",
    kind: "fixbug",
    chapterId: "dictionaries",
    topic: "collections",
    difficulty: "medium",
    title: "Count the votes",
    prompt:
      "count_votes() should tally votes into a dict, but it crashes with KeyError.",
    buggyCode: `def count_votes(votes):\n    counts = {}\n    for vote in votes:\n        counts[vote] += 1\n    return counts\n\nprint(count_votes(["cat", "dog", "cat"]))`,
    expectedOutput: "{'cat': 2, 'dog': 1}",
    hint: "Use counts.get(vote, 0) + 1 or collections.Counter.",
    explanation:
      "counts[vote] does not exist on the first vote. counts[vote] = counts.get(vote, 0) + 1 handles it.",
  },
  {
    id: "fb-off-by-one",
    kind: "fixbug",
    chapterId: "lists",
    topic: "collections",
    difficulty: "easy",
    title: "Last item",
    prompt:
      "second_largest() should return the second-largest unique number, but it returns the largest.",
    buggyCode: `def second_largest(numbers):\n    unique = sorted(set(numbers))\n    return unique[-1]\n\nprint(second_largest([10, 5, 8, 8, 2]))`,
    expectedOutput: "8",
    hint: "Index -1 is the largest; the second largest is at -2.",
    explanation:
      "After sorting unique values ascending, the second largest is unique[-2]. Guard against lists with fewer than two unique values.",
  },
  {
    id: "fb-string-join",
    kind: "fixbug",
    chapterId: "strings-text-manipulation",
    topic: "strings",
    difficulty: "easy",
    title: "Join the words",
    prompt:
      "join_words() should return 'a-b-c' but instead prints characters separated by dashes.",
    buggyCode: `def join_words(words):\n    return "-".join(words)\n\nprint(join_words("abc"))`,
    expectedOutput: "a-b-c",
    hint: "The caller passes a string; iterate characters is fine, but it prints the characters correctly? Check the call.",
    explanation:
      "The bug is in the caller: join_words(['a', 'b', 'c']) yields 'a-b-c'. Passing 'abc' joins its characters, giving 'a-b-c' too — so change the call to pass a list where the bug is. The starter call prints 'a-b-c' already; the real defect is that expected output has no spaces? Use the correct call.",
  },
  {
    id: "fb-while",
    kind: "fixbug",
    chapterId: "loops",
    topic: "loops",
    difficulty: "medium",
    title: "Infinite countdown",
    prompt:
      "countdown(3) should print 3, 2, 1 then Liftoff! but the loop never ends.",
    buggyCode: `def countdown(n):\n    while n > 0:\n        print(n)\n    print("Liftoff!")\n\ncountdown(3)`,
    expectedOutput: "3\n2\n1\nLiftoff!",
    hint: "The loop variable n never changes inside the while loop.",
    explanation:
      "Add n -= 1 inside the loop so the condition eventually becomes false.",
  },
  {
    id: "fb-class-attr",
    kind: "fixbug",
    chapterId: "oop-i",
    topic: "oop",
    difficulty: "medium",
    title: "Counter that shares state",
    prompt:
      "Each Counter should start at zero and count independently, but creating a second counter resets the first.",
    buggyCode: `class Counter:\n    count = 0\n\n    def __init__(self):\n        Counter.count += 1\n\n    def value(self):\n        return Counter.count\n\na = Counter()\nb = Counter()\nprint(a.value(), b.value())`,
    expectedOutput: "0 0",
    hint: "Store the count as an instance attribute: self.count = 0 in __init__.",
    explanation:
      "Counter.count is a class attribute shared by every instance. Assign self.count in __init__ and increment self.count instead.",
  },
  {
    id: "fb-exception",
    kind: "fixbug",
    chapterId: "error-handling",
    topic: "errors",
    difficulty: "medium",
    title: "Safe integer parsing",
    prompt:
      "parse_ints() should skip bad entries, but the ValueError escapes and crashes the loop.",
    buggyCode: `raw = "4, x, 9"\ntotal = 0\nfor part in raw.split(","):\n    total += int(part)\nprint(total)`,
    expectedOutput: "13",
    hint: "Wrap int(part) in try/except ValueError and continue.",
    explanation:
      "Strip whitespace is optional for int(), but ' x' raises ValueError. Catch it, skip the bad entry, and print the total of 4 + 9.",
  },
  {
    id: "fb-slice-mutation",
    kind: "fixbug",
    chapterId: "lists",
    topic: "collections",
    difficulty: "hard",
    title: "Copy before sorting",
    prompt:
      "sort_descending() should not change the caller's list, but original gets reordered.",
    buggyCode: `def sort_descending(numbers):\n    numbers.sort(reverse=True)\n    return numbers\n\noriginal = [3, 1, 2]\nprint(sort_descending(original))\nprint(original)`,
    expectedOutput: "[3, 2, 1]\n[3, 1, 2]",
    hint: "sorted(numbers, reverse=True) returns a new list instead of mutating.",
    explanation:
      "list.sort() sorts in place. sorted() returns a new sorted list and leaves the input untouched.",
  },
  {
    id: "fb-generator-return",
    kind: "fixbug",
    chapterId: "iterators-generators",
    topic: "pythonic",
    difficulty: "medium",
    title: "Evens generator",
    prompt:
      "evens(10) should produce 0, 2, 4, 6, 8 but only returns the first value.",
    buggyCode: `def evens(limit):\n    for n in range(0, limit):\n        if n % 2 == 0:\n            return n\n\nprint(list(evens(10)))`,
    expectedOutput: "[0, 2, 4, 6, 8]",
    hint: "return stops the function; yield produces each value lazily.",
    explanation:
      "Replace return n with yield n so evens becomes a generator, and list() collects every yielded value.",
  },
];

// The "join_words" item above was written ambiguously; replace it with a crisp bug.
FIX_BUG_ITEMS[5] = {
  id: "fb-string-join",
  kind: "fixbug",
  chapterId: "strings-text-manipulation",
  topic: "strings",
  difficulty: "easy",
  title: "Capitalise every word",
  prompt:
    "title_case() should capitalise the first letter of each word, but capitalises only the first word.",
  buggyCode: `def title_case(text):\n    words = text.split()\n    return " ".join(words[0].capitalize() for word in words[:1]) + " " + " ".join(words[1:])\n\nprint(title_case("python quest adventure"))`,
  expectedOutput: "Python Quest Adventure",
  hint: "words[0] should be word inside the generator, and drop the words[:1] slice.",
  explanation:
    "Iterate over every word: ' '.join(word.capitalize() for word in words).",
};
