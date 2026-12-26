export interface Chapter {
  id: string;
  index: number;
  title: string;
  theory: TheoryPage[];
  examples: Example[];
  challenges: Challenge[];
  quiz: QuizQuestion[];
  funTask: FunTask;
  xpReward: number;
  isBossCheckpoint?: boolean;
}

export interface TheoryPage {
  title: string;
  content: string;
  codeExample?: string;
}

export interface Example {
  title: string;
  description: string;
  code: string;
  output: string;
}

export interface Challenge {
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
  difficulty: "easy" | "medium" | "hard";
}

export interface QuizQuestion {
  type: "mcq" | "fill-blank" | "code-output" | "spot-bug";
  question: string;
  code?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FunTask {
  title: string;
  description: string;
  instructions: string[];
  starterCode: string;
  expectedBehavior: string;
  hint: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: "welcome-to-terminal",
    index: 0,
    title: "Welcome to the Terminal",
    theory: [
      {
        title: "What is Python?",
        content:
          "Python is a high-level, interpreted programming language created by Guido van Rossum in 1991. It emphasizes code readability with its clean syntax and indentation-based block structure. Python is used for web development, data science, AI, automation, and more. The language is dynamically typed and garbage-collected, making it beginner-friendly while remaining powerful for experts.\n\nWhen you write Python code, you create a .py file and run it through the Python interpreter. The interpreter reads your code line by line and executes it immediately, which makes Python an interpreted language. This allows for rapid development and easy debugging.\n\nIn this course, you will learn Python from scratch. Each chapter builds on the previous one, so follow them in order. By the end, you will have built real projects and mastered core programming concepts.",
        codeExample:
          '# Your first Python program\nprint("Hello, World!")\n# This prints text to the screen',
      },
      {
        title: "The print() Function",
        content:
          "The print() function is your window to see what your program is doing. It outputs text (strings) or other values to the console (terminal). You can print multiple items by separating them with commas, and Python automatically adds a space between them.\n\nprint() accepts several keyword arguments: sep (separator between items, default space), end (what to print at the end, default newline), and file (where to print, default sys.stdout). You can also use escape sequences like \\n for newline and \\t for tab inside strings.\n\nUsing print() effectively is essential for debugging and understanding your program flow.",
        codeExample:
          'print("Hello, World!")\nprint(42)\nprint("The answer is", 42)\nprint("apple", "banana", "cherry", sep=", ")\nprint("No newline", end="")\nprint(" continues here")\nprint("Line1\\nLine2\\nLine3")',
      },
      {
        title: "Comments and Basic Syntax",
        content:
          "Comments are notes you leave in your code for yourself or other programmers. Python ignores them completely when running. Use the hash symbol (#) for single-line comments. There is no native multi-line comment syntax, but you can use triple-quoted strings which act as multi-line comments when not assigned to a variable.\n\nPython syntax rules are simple but strict: statements usually end with a newline (not semicolons), and blocks of code are defined by indentation (4 spaces is the standard). Consistency with indentation is critical - mixing tabs and spaces will cause an IndentationError.\n\nCase sensitivity matters: myVar and myvar are different variables. Python follows snake_case by convention for variable names (lowercase with underscores).",
        codeExample:
          '# This is a single-line comment\nprint("Comments are ignored")  # inline comment\n\n"""\nThis is a multi-line string used as a comment.\nIt can span several lines.\n"""\n\nprint("Hello")  # Statement ends at newline\nprint("World")  # No semicolon needed',
      },
    ],
    examples: [
      {
        title: "First Print",
        description: "The simplest Python program that prints a greeting.",
        code: 'print("Hello, World!")',
        output: "Hello, World!",
      },
      {
        title: "Multiple Arguments",
        description:
          "Print several values in one statement with custom separators.",
        code: 'name = "Alice"\nage = 25\nprint("Name:", name, "Age:", age)\nprint(1, 2, 3, 4, 5, sep="-")',
        output: "Name: Alice Age: 25\n1-2-3-4-5",
      },
      {
        title: "Escape Sequences",
        description: "Using special characters inside strings.",
        code: 'print("Hello\\nWorld")\nprint("Tab\\tbetween")\nprint("Quote: \\"Hello\\"")\nprint("Backslash: \\\\")',
        output: 'Hello\nWorld\nTab\tbetween\nQuote: "Hello"\nBackslash: \\',
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that prints your name, age, and favorite color, each on a separate line.",
        starterCode: "# Print your details on separate lines\n",
        expectedOutput: "Alice\n25\nBlue",
        hints: [
          "Use three separate print() statements",
          "Each print outputs a newline by default",
          "You can also use a single print with \\n",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Print the numbers 1 through 5 separated by arrows (->). Example: 1->2->3->4->5",
        starterCode: "# Print numbers with arrow separators\n",
        expectedOutput: "1->2->3->4->5",
        hints: [
          "Use the sep parameter of print()",
          "Pass the numbers as separate arguments",
          'The separator should be "->"',
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that prints a simple ASCII art house using multiple print statements. Use characters like /, \\, |, -, and _ to draw a house.",
        starterCode: "# Draw an ASCII house\n",
        expectedOutput: "   /\\\n  /  \\\n /____\\\n |    |\n |____|",
        hints: [
          "Each line needs its own print statement",
          "Use escape sequences for special characters like backslash",
          "Count spaces carefully for alignment",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          'Fix this code so it prints "Hello World" (without quotes) on one line: print("Hello) print("World")',
        starterCode: 'print("Hello) print("World")',
        expectedOutput: "Hello World",
        hints: [
          "The strings are missing closing quotes",
          "Both prints should be on separate lines or use a single print",
          "Remember the comma separator",
        ],
        difficulty: "easy",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What function do you use to display output in Python?",
        options: ["output()", "echo()", "print()", "write()"],
        answer: "print()",
        explanation:
          "The print() function is Python's built-in way to display text and values to the console.",
      },
      {
        type: "mcq",
        question: "What character starts a single-line comment in Python?",
        options: ["//", "#", "--", "/*"],
        answer: "#",
        explanation:
          "Python uses the hash symbol (#) for single-line comments.",
      },
      {
        type: "fill-blank",
        question: 'Fill in the blank to print "Hello Python": print("______")',
        answer: "Hello Python",
        explanation:
          'The string "Hello Python" goes inside the print function parentheses.',
      },
      {
        type: "mcq",
        question: 'What does print("one", "two", "three", sep=" | ") output?',
        options: [
          "one | two | three",
          "one two three",
          "one|two|three",
          "one, two, three",
        ],
        answer: "one | two | three",
        explanation:
          'The sep argument replaces the default space separator with " | ".',
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'print("Line1")\nprint("Line2")',
        options: [
          "Line1 Line2",
          "Line1\\nLine2",
          "Line1\nLine2",
          '"Line1""Line2"',
        ],
        answer: "Line1\nLine2",
        explanation:
          "Each print() call outputs its content followed by a newline, so the output appears on two lines.",
      },
      {
        type: "spot-bug",
        question: "What is the error in this code?",
        code: 'print("Hello"\nprint("World")',
        options: [
          "Missing comma",
          "Missing closing parenthesis on line 1",
          "Wrong function name",
          "Missing quotes",
        ],
        answer: "Missing closing parenthesis on line 1",
        explanation:
          "Line 1 is missing the closing parenthesis for the print function call.",
      },
      {
        type: "fill-blank",
        question:
          'To print text without a trailing newline, use print("text", end="____")',
        answer: '""',
        explanation:
          "Setting end to an empty string suppresses the default newline character.",
      },
      {
        type: "mcq",
        question: "Which of these is NOT valid Python?",
        options: ['print("Hi")', 'Print("Hi")', "print(42)", 'print("A", "B")'],
        answer: 'Print("Hi")',
        explanation:
          "Python is case-sensitive. print() is the function; Print() with capital P would cause a NameError unless defined.",
      },
    ],
    funTask: {
      title: "Personal Introduction Banner",
      description:
        "Create a program that prints a decorative banner introducing yourself. Use ASCII art borders, your name, age, hobby, and a fun fact.",
      instructions: [
        "Print a decorative top border using stars, dashes, or other characters",
        "Print your name centered in the banner",
        "Print your age on the next line",
        "Print your favorite hobby",
        "Print a fun fact about yourself",
        "Print a bottom border matching the top border",
      ],
      starterCode:
        '# Welcome Banner\n# Print a decorative introduction\n\nprint("=" * 40)\n# Add your code here\nprint("=" * 40)\n',
      expectedBehavior:
        "The program prints a visually appealing banner with the user's personal information centered between decorative borders.",
      hint: 'Use string multiplication (like "=" * 40) to create repeating characters for borders. Use print() with spaces for centering.',
    },
    xpReward: 120,
  },
  {
    id: "variables-data-types",
    index: 1,
    title: "Variables & Data Types",
    theory: [
      {
        title: "Variables in Python",
        content:
          "Variables are named containers that store data in memory. In Python, you create a variable by assigning a value with the equals sign (=). Python is dynamically typed, meaning you don't need to declare the type of a variable — the interpreter infers it from the value you assign. You can even reassign a variable to a different type later.\n\nVariable names must follow rules: they can contain letters, digits, and underscores; they cannot start with a digit; they are case-sensitive; and they cannot be Python keywords (like if, for, while, class, etc.). Convention dictates snake_case for variable names.\n\nVariables hold references to objects in memory. When you assign a = 5, the name 'a' points to the integer object 5. Multiple variables can reference the same object.",
        codeExample:
          '# Variable assignment\nname = "Alice"\nage = 25\nheight = 1.68\nis_student = True\n\nprint(name, age, height, is_student)\n\n# Variables can be reassigned\nage = 26\nprint(age)  # Now 26',
      },
      {
        title: "Basic Data Types",
        content:
          "Python has several built-in data types. The basic ones are:\n\nint: Whole numbers like 42, -7, 0. Integers have unlimited precision in Python 3.\n\nfloat: Decimal numbers like 3.14, -2.5, 1.0. Floats are double-precision (64-bit) numbers. Division always returns a float.\n\nstr: Text enclosed in single ('), double (\"), or triple (''' or \"\"\") quotes. Strings are immutable sequences of Unicode characters.\n\nbool: Boolean values True or False. Used for logical operations and conditionals.\n\nNoneType: The None value represents the absence of a value. It is Python's null equivalent.",
        codeExample:
          "# Integer\ncount = 10\nprint(type(count))  # <class 'int'>\n\n# Float\nprice = 19.99\nprint(type(price))  # <class 'float'>\n\n# String\nmessage = \"Hello\"\nprint(type(message))  # <class 'str'>\n\n# Boolean\nalive = True\nprint(type(alive))  # <class 'bool'>\n\n# None\nresult = None\nprint(type(result))  # <class 'NoneType'>",
      },
      {
        title: "Type Casting",
        content:
          'Type casting (type conversion) lets you convert a value from one type to another. Use int(), float(), str(), and bool() functions to perform conversions. Not all conversions are valid — for example, converting the string "hello" to an integer will raise a ValueError.\n\nImplicit conversion happens automatically in some contexts, like when you add an int and a float (the int is promoted to float). Explicit conversion is when you use the conversion functions yourself.\n\nBoolean conversion follows truthiness rules: 0, 0.0, "", [], {}, None, and False are falsy; everything else is truthy.',
        codeExample:
          '# Implicit conversion\nresult = 5 + 3.14  # int + float = float\nprint(result, type(result))  # 8.14 <class \'float\'>\n\n# Explicit conversion\nage_str = "25"\nage_int = int(age_str)\nprint(age_int + 5)  # 30\n\npi = 3.14159\npi_str = str(pi)\nprint("Pi is " + pi_str)  # Pi is 3.14159\n\n# Boolean conversion\nprint(bool(1), bool(0))    # True False\nprint(bool(""), bool("a"))  # False True\nprint(bool(None))           # False',
      },
    ],
    examples: [
      {
        title: "Variable Assignment",
        description: "Create and use variables of different types.",
        code: 'name = "Bob"\nage = 30\nscore = 95.5\npassed = True\n\nprint(name, "is", age, "years old")\nprint("Score:", score)\nprint("Passed:", passed)',
        output: "Bob is 30 years old\nScore: 95.5\nPassed: True",
      },
      {
        title: "Type Checking",
        description: "Use type() to check what type a variable is.",
        code: 'a = 42\nb = 3.14\nc = "Hello"\nd = True\ne = None\n\nprint(type(a))\nprint(type(b))\nprint(type(c))\nprint(type(d))\nprint(type(e))',
        output:
          "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n<class 'NoneType'>",
      },
      {
        title: "Type Conversion in Action",
        description: "Convert between types and see what works.",
        code: '# String to int\nage = "25"\nprint(int(age) + 5)\n\n# Float to int (truncates decimal)\nprint(int(3.99))\n\n# Int to float\nprint(float(10))\n\n# Number to string\nprint("Value: " + str(42))\n\n# Truthy and falsy\nprint(bool(1), bool(0), bool("False"))',
        output: "30\n3\n10.0\nValue: 42\nTrue False True",
      },
    ],
    challenges: [
      {
        prompt:
          "Create variables for your name (string), age (int), height (float), and student status (bool). Print them all in one sentence.",
        starterCode: "# Create and print variables\n",
        expectedOutput:
          "Alice is 25 years old, 1.68m tall, and is a student: True",
        hints: [
          "Use separate variables for each piece of data",
          "Use print() with commas or f-strings",
          "Convert numbers to strings if using + concatenation",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a program that asks the user for two numbers using input(), converts them to integers, adds them, and prints the result with a message.",
        starterCode:
          'a = input("Enter first number: ")\nb = input("Enter second number: ")\n# Convert and add here\n',
        expectedOutput: "The sum is: 15",
        hints: [
          "input() always returns a string",
          "Use int() to convert to integer",
          "Store the result and print with a message",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Given a float number, print its integer part, its float part rounded to 2 decimals, and its string representation.",
        starterCode:
          "num = 123.45678\n# Print int part, float rounded to 2 decimals, and string\n",
        expectedOutput: "Integer: 123\nRounded: 123.46\nString: 123.45678",
        hints: [
          "Use int() to truncate the decimal part",
          "Use round() with a second argument for decimal places",
          "Use str() to convert to string",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is the type of 5.0 in Python?",
        options: ["int", "float", "str", "double"],
        answer: "float",
        explanation:
          "5.0 has a decimal point, so Python stores it as a float. Even whole numbers followed by .0 are floats.",
      },
      {
        type: "fill-blank",
        question: "The function to check a variable's type is ____()",
        answer: "type",
        explanation: "type() returns the type of any Python object.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: 'year = "2024"\nprint(year + 1)',
        options: [
          "year should be a number",
          "Cannot add string and integer",
          "Missing parentheses",
          "print() needs quotes",
        ],
        answer: "Cannot add string and integer",
        explanation:
          'year is a string ("2024"), and 1 is an integer. You cannot use + between str and int without explicit conversion.',
      },
      {
        type: "mcq",
        question: "Which of these is NOT a valid variable name in Python?",
        options: ["my_var", "_private", "2nd_place", "data"],
        answer: "2nd_place",
        explanation:
          "Variable names cannot start with a digit. They can contain letters, digits, and underscores but must start with a letter or underscore.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "x = True\ny = False\nprint(x, y, type(x))",
        options: [
          "True False <class 'bool'>",
          "true false <class 'bool'>",
          "True False <class 'int'>",
          "1 0 <class 'bool'>",
        ],
        answer: "True False <class 'bool'>",
        explanation:
          "Booleans print as True and False in Python, and type() confirms they are bool type.",
      },
      {
        type: "mcq",
        question: 'What does int("101", 2) return?',
        options: ["101", "5", "3", "Error"],
        answer: "5",
        explanation:
          'int() with a second argument interprets the string in that base. "101" in base 2 (binary) equals 5 in decimal.',
      },
      {
        type: "fill-blank",
        question: 'The value that represents "no value" in Python is ____',
        answer: "None",
        explanation:
          "None is Python's null value, of type NoneType. It indicates the absence of a value.",
      },
      {
        type: "mcq",
        question: "What is the result of bool([])?",
        options: ["True", "False", "None", "Error"],
        answer: "False",
        explanation:
          'Empty containers like [] (empty list), "" (empty string), {} (empty dict) are falsy in Python.',
      },
    ],
    funTask: {
      title: "Personal Data Profile",
      description:
        "Create a program that stores your personal information in variables and prints a formatted profile card.",
      instructions: [
        "Create string variables: name, city, occupation, favorite_quote",
        "Create numeric variables: age, height_in_cm, siblings_count",
        "Create boolean variables: likes_coffee, is_vegetarian",
        "Create a nice formatted output showing all the information",
        "Include a section showing the type of each variable",
      ],
      starterCode:
        '# Personal Data Profile\nname = "Your Name"\n# Add more variables here\n\n# Print profile card\nprint("=" * 40)\nprint("PERSONAL PROFILE")\nprint("=" * 40)\n# Print your variables here\n',
      expectedBehavior:
        "The program outputs a neatly formatted profile card showing all personal information with labels.",
      hint: 'Use f-strings or string concatenation with str() for formatting. Use "=" * 40 for separator lines.',
    },
    xpReward: 130,
  },
  {
    id: "all-operators",
    index: 2,
    title: "All Operators",
    theory: [
      {
        title: "Arithmetic & Assignment Operators",
        content:
          "Arithmetic operators perform mathematical operations: + (addition), - (subtraction), * (multiplication), / (division, always returns float), // (floor division, returns integer), % (modulus, remainder), and ** (exponentiation/power).\n\nAssignment operators assign values to variables. The basic assignment is =. Compound assignment operators combine arithmetic with assignment: +=, -=, *=, /=, //=, %=, **=. These are shorthand: x += 5 means x = x + 5.\n\nDivision behavior is important: / always returns a float, while // truncates toward negative infinity (floor division). Modulo % returns the remainder of division.",
        codeExample:
          "# Arithmetic\nprint(10 + 3)   # 13\nprint(10 - 3)   # 7\nprint(10 * 3)   # 30\nprint(10 / 3)   # 3.333...\nprint(10 // 3)  # 3\nprint(10 % 3)   # 1\nprint(10 ** 3)  # 1000\n\n# Assignment\nx = 10\nx += 5  # x = x + 5\nprint(x)  # 15\nx //= 4  # x = x // 4\nprint(x)  # 3",
      },
      {
        title: "Comparison & Logical Operators",
        content:
          "Comparison operators compare values and return a boolean (True/False): == (equal), != (not equal), < (less than), > (greater than), <= (less than or equal), >= (greater than or equal).\n\nChaining comparisons works naturally: 1 < x < 10 checks if x is between 1 and 10.\n\nLogical operators combine boolean expressions: and (both true), or (at least one true), not (inverts boolean). Python uses short-circuit evaluation: if the first operand of an and is False, the second is not evaluated. Similarly, if the first operand of an or is True, the second is skipped.",
        codeExample:
          '# Comparisons\nprint(5 == 5)   # True\nprint(5 != 5)   # False\nprint(10 > 5)   # True\nprint(3 < 2)    # False\nprint(5 <= 5)   # True\n\n# Chaining\nx = 7\nprint(1 < x < 10)  # True\n\n# Logical operators\na = True\nb = False\nprint(a and b)  # False\nprint(a or b)   # True\nprint(not a)    # False\n\n# Short-circuit\nprint(False and print("Never runs"))  # False',
      },
      {
        title: "Identity, Membership & Bitwise Operators",
        content:
          "Identity operators check if two variables reference the same object in memory: is (same object), is not (different objects). Do not confuse is with == (value equality). Use is for comparing with None, True, False.\n\nMembership operators check if a value exists in a collection: in (is a member), not in (is not a member). Works with strings, lists, tuples, sets, dictionaries (checks keys).\n\nBitwise operators operate on integers at the bit level: & (AND), | (OR), ^ (XOR), ~ (NOT, complement), << (left shift), >> (right shift). These are used in low-level programming, flags, and certain algorithms.",
        codeExample:
          '# Identity\na = [1, 2, 3]\nb = [1, 2, 3]\nc = a\nprint(a == b)   # True (same value)\nprint(a is b)   # False (different objects)\nprint(a is c)   # True (same object)\n\n# Membership\nprint("he" in "hello")    # True\nprint(3 in [1, 2, 3])     # True\nprint("x" not in "hello") # True\n\n# Bitwise\nprint(5 & 3)   # 1  (101 & 011 = 001)\nprint(5 | 3)   # 7  (101 | 011 = 111)\nprint(5 ^ 3)   # 6  (101 ^ 011 = 110)\nprint(~5)      # -6 (inverts all bits)\nprint(5 << 1)  # 10 (left shift = multiply by 2)\nprint(5 >> 1)  # 2  (right shift = floor divide by 2)',
      },
      {
        title: "Operator Precedence",
        content:
          "Python follows a strict order of operations (PEMDAS-like). From highest to lowest precedence:\n\n1. Parentheses ()\n2. Exponentiation **\n3. Unary +, -, ~\n4. *, /, //, %\n5. +, -\n6. <<, >>\n7. &\n8. ^\n9. |\n10. Comparison: ==, !=, <, >, <=, >=\n11. is, in, not in\n12. not\n13. and\n14. or\n15. Assignment: =, +=, -=, etc.\n\nWhen in doubt, use parentheses to make precedence explicit and improve readability.",
        codeExample:
          "# Precedence examples\nprint(2 + 3 * 4)      # 14 (not 20)\nprint((2 + 3) * 4)    # 20\nprint(2 ** 3 * 4)     # 32 (2**3=8, 8*4=32)\nprint(2 ** (3 * 4))   # 4096 (2**12)\nprint(10 - 3 + 2)     # 9 (left to right)\nprint(10 - (3 + 2))   # 5\n\n# Complex expression\nx = 5 + 3 * 2 ** 2 - 8 / 4\n# 2**2 = 4, 3*4 = 12, 8/4 = 2, 5+12-2 = 15\nprint(x)  # 15.0",
      },
    ],
    examples: [
      {
        title: "Arithmetic in Action",
        description:
          "Use all arithmetic operators to calculate various results.",
        code: 'a, b = 17, 5\nprint("Addition:", a + b)\nprint("Subtraction:", a - b)\nprint("Multiplication:", a * b)\nprint("Division:", a / b)\nprint("Floor div:", a // b)\nprint("Modulus:", a % b)\nprint("Power:", a ** b)',
        output:
          "Addition: 22\nSubtraction: 12\nMultiplication: 85\nDivision: 3.4\nFloor div: 3\nModulus: 2\nPower: 1419857",
      },
      {
        title: "Comparison & Logic",
        description: "Combine comparisons to make decisions.",
        code: 'age = 20\nhas_license = True\n\nalready_driving = not has_license\nprint(already_driving)\n\ncan_drive = age >= 18 and has_license\nprint("Can drive:", can_drive)\n\nteens_only = 13 <= age <= 19\nprint("Is teen:", teens_only)',
        output: "False\nCan drive: True\nIs teen: False",
      },
      {
        title: "Bitwise Operations",
        description:
          "Demonstrate bitwise operators with binary representation.",
        code: 'x = 12  # 1100\ny = 10  # 1010\n\nprint(bin(x), bin(y))\nprint("AND:", x & y, bin(x & y))\nprint("OR:", x | y, bin(x | y))\nprint("XOR:", x ^ y, bin(x ^ y))\nprint("Left shift x by 2:", x << 2)\nprint("Right shift x by 1:", x >> 1)',
        output:
          "0b1100 0b1010\nAND: 8 0b1000\nOR: 14 0b1110\nXOR: 6 0b110\nLeft shift x by 2: 48\nRight shift x by 1: 6",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that takes two numbers as input and prints the result of all arithmetic operations between them (+, -, *, /, //, %, **).",
        starterCode:
          'a = float(input("Enter first number: "))\nb = float(input("Enter second number: "))\n# Print all arithmetic results\n',
        expectedOutput:
          "5.0 + 3.0 = 8.0\n5.0 - 3.0 = 2.0\n5.0 * 3.0 = 15.0\n5.0 / 3.0 = 1.6667\n5.0 // 3.0 = 1.0\n5.0 % 3.0 = 2.0\n5.0 ** 3.0 = 125.0",
        hints: [
          "Store the inputs as float to handle decimal input",
          "Use round() to format float output",
          "Separate each result with print()",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that checks if a given year is a leap year using operators. A leap year is divisible by 4, but not by 100, unless also divisible by 400.",
        starterCode:
          'year = int(input("Enter year: "))\n# Check leap year condition\n',
        expectedOutput: "2024 is a leap year: True",
        hints: [
          "Use modulo (%) to check divisibility",
          "Combine conditions with and/or",
          "The condition is: (divisible by 4) and (not divisible by 100 or divisible by 400)",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that uses bitwise operators to check if a number is odd or even. Print the binary representation of the number too.",
        starterCode:
          'num = int(input("Enter an integer: "))\n# Use bitwise AND to check odd/even\n',
        expectedOutput: "Number: 7\nBinary: 111\nIs odd: True",
        hints: [
          "The least significant bit determines oddness",
          "Use & 1 to isolate the least significant bit",
          "Use bin() to get binary string",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is the result of 15 // 4 in Python?",
        options: ["3", "3.75", "3.0", "4"],
        answer: "3",
        explanation:
          "Floor division (//) rounds down to the nearest integer. 15 / 4 = 3.75, floored is 3. The result is an int when both operands are ints.",
      },
      {
        type: "fill-blank",
        question: "The exponentiation operator in Python is ____",
        answer: "**",
        explanation:
          "The ** operator raises a number to the power of another. For example, 2 ** 3 equals 8.",
      },
      {
        type: "mcq",
        question: "What does the expression 5 & 3 evaluate to?",
        options: ["1", "7", "6", "0"],
        answer: "1",
        explanation:
          "5 in binary is 101, 3 is 011. Bitwise AND: 101 & 011 = 001, which is 1 in decimal.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "print(not (5 > 3 and 2 < 1))",
        options: ["True", "False", "Error", "None"],
        answer: "True",
        explanation:
          "5 > 3 is True, 2 < 1 is False. True and False = False. not False = True.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "a = [1, 2, 3]\nb = [1, 2, 3]\nprint(a is b)  # Expecting True",
        options: [
          "is cannot compare lists",
          "a and b are different objects",
          "Should use == instead",
          "Both B and C",
        ],
        answer: "Both B and C",
        explanation:
          "a and b are two different list objects with the same value. is checks identity (same object), not value equality. == would return True.",
      },
      {
        type: "fill-blank",
        question:
          "The operator that checks if a value exists in a collection is ____",
        answer: "in",
        explanation:
          'The in operator checks membership. For example, "a" in "apple" returns True.',
      },
      {
        type: "mcq",
        question: "What does |= do in Python?",
        options: [
          "Bitwise OR assignment",
          "Logical OR assignment",
          "Bitwise AND assignment",
          "Comparison operator",
        ],
        answer: "Bitwise OR assignment",
        explanation:
          "x |= y is shorthand for x = x | y. It performs bitwise OR and assigns the result back to x.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "x = 3\nx += 2 * 5\nprint(x)",
        options: ["25", "13", "30", "10"],
        answer: "13",
        explanation:
          "Assignment operators have lowest precedence. First 2 * 5 = 10, then x += 10 means x = 3 + 10 = 13.",
      },
    ],
    funTask: {
      title: "Unit Converter With Operator Challenge",
      description:
        "Create a program that converts between different units using operators. Include temperature (C to F), distance (km to miles), and weight (kg to lbs).",
      instructions: [
        "Take user input for a value and the conversion type",
        "Use appropriate arithmetic operators for each conversion",
        "Use comparison operators to select the correct conversion formula",
        "Use logical operators to validate input ranges",
        "Print the result with appropriate formatting",
      ],
      starterCode:
        '# Unit Converter\nprint("Conversions: 1-C to F, 2-KM to MI, 3-KG to LB")\nchoice = input("Choose conversion (1-3): ")\nvalue = float(input("Enter value: "))\n\n# Conversion formulas:\n# C to F: (c * 9/5) + 32\n# KM to MI: km * 0.621371\n# KG to LB: kg * 2.20462\n\n# Add your conversion logic here\n',
      expectedBehavior:
        "The program asks the user to pick a conversion type and enter a value, then outputs the converted result with proper formatting.",
      hint: "Use if/elif/else (from the next chapter) or a dictionary mapping choice numbers to conversion functions.",
    },
    xpReward: 130,
  },
  {
    id: "strings-text-manipulation",
    index: 3,
    title: "Strings & Text Manipulation",
    theory: [
      {
        title: "String Basics & Indexing",
        content:
          "Strings are sequences of characters enclosed in quotes. Python supports single quotes ('), double quotes (\"), and triple quotes (''' or \"\"\") for multi-line strings. Strings are immutable — once created, you cannot change individual characters.\n\nIndexing accesses individual characters. Python uses zero-based indexing: the first character is at index 0. Negative indexing counts from the end: index -1 is the last character. Accessing an out-of-range index raises an IndexError.\n\nSlicing extracts a substring using the syntax [start:stop:step]. start is inclusive, stop is exclusive. Omitting start means from the beginning, omitting stop means to the end, and step determines the stride.",
        codeExample:
          '# String creation\ns1 = "Hello"\ns2 = \'Python\'\ns3 = """Multi-line\nstring"""\n\n# Indexing\ns = "Python"\nprint(s[0])    # P\nprint(s[-1])   # n\nprint(s[2])    # t\n\n# Slicing\nprint(s[0:3])   # Pyt\nprint(s[:3])    # Pyt\nprint(s[3:])    # hon\nprint(s[::2])   # Pto\nprint(s[::-1])  # nohtyP',
      },
      {
        title: "f-Strings & Formatting",
        content:
          "f-Strings (formatted string literals) are the modern way to embed expressions inside strings. Prefix the string with f or F and use {expression} to insert values. You can include any valid Python expression inside the braces.\n\nf-Strings support format specifiers: :.2f for 2 decimal places, :>10 for right-aligned in width 10, :<10 for left-aligned, :^10 for centered, :b for binary, :x for hexadecimal, :, for comma as thousands separator.\n\nOlder formatting methods include .format() and %-formatting, but f-strings are preferred for their readability and performance.",
        codeExample:
          '# f-strings\nname = "Alice"\nage = 25\nprint(f"My name is {name} and I am {age} years old")\n\n# Expressions inside\nprint(f"5 + 3 = {5 + 3}")\nprint(f"Uppercase: {name.upper()}")\n\n# Format specifiers\npi = 3.14159265\nprint(f"Pi to 2 decimals: {pi:.2f}")\nprint(f"Pi to 4 decimals: {pi:.4f}")\n\n# Alignment\nprint(f"|{\'left\':<10}|")\nprint(f"|{\'right\':>10}|")\nprint(f"|{\'center\':^10}|")\n\n# Binary and hex\nnum = 255\nprint(f"{num} in binary: {num:b}, hex: {num:x}")',
      },
      {
        title: "String Methods",
        content:
          "Python strings have a rich set of built-in methods. Since strings are immutable, these methods always return a new string — they never modify the original.\n\nCase methods: upper(), lower(), capitalize(), title(), swapcase().\n\nSearching and checking: find(), index(), count(), startswith(), endswith(), in operator.\n\nModification: strip(), lstrip(), rstrip(), replace(), join(), split().\n\nClassification: isalpha(), isdigit(), isalnum(), isspace(), islower(), isupper().\n\nUnderstanding these methods is essential for text processing and data cleaning.",
        codeExample:
          '# Case methods\ntext = "hello Python"\nprint(text.upper())     # HELLO PYTHON\nprint(text.lower())     # hello python\nprint(text.capitalize())  # Hello python\nprint(text.title())     # Hello Python\n\n# Searching\nprint(text.find("Python"))  # 6\nprint(text.count("l"))      # 2\nprint(text.startswith("he"))  # True\n\n# Modification\ndirty = "  hello  "\nprint(dirty.strip())    # "hello"\nprint(dirty.lstrip())   # "hello  "\nprint(text.replace("Python", "World"))  # hello World\n\n# Split and join\ncsv = "a,b,c"\nprint(csv.split(","))  # [\'a\', \'b\', \'c\']\nparts = ["a", "b", "c"]\nprint("-".join(parts))  # a-b-c',
      },
    ],
    examples: [
      {
        title: "String Slicing Magic",
        description: "Use slicing to extract different parts of a string.",
        code: 's = "Python Programming"\nprint("Original:", s)\nprint("First 6 chars:", s[:6])\nprint("Last 11 chars:", s[-11:])\nprint("Every 2nd char:", s[::2])\nprint("Reversed:", s[::-1])\nprint("Without first 7:", s[7:])\nprint("Middle:", s[7:13])',
        output:
          "Original: Python Programming\nFirst 6 chars: Python\nLast 11 chars: Programming\nEvery 2nd char: Pto rgamn\nReversed: gnimmargorP nohtyP\nWithout first 7: Programming\nMiddle: Progra",
      },
      {
        title: "f-String Formatting",
        description: "Use f-strings to create formatted output.",
        code: 'item = "Apple"\nprice = 0.75\nquantity = 5\n\nprint(f"Item: {item}")\nprint(f"Price: ${price:.2f}")\nprint(f"Quantity: {quantity}")\nprint(f"Total: ${price * quantity:.2f}")\n\nname = "Bob"\nscore = 92.567\nprint(f"{name:>10}: {score:.1f}%")',
        output:
          "Item: Apple\nPrice: $0.75\nQuantity: 5\nTotal: $3.75\n       Bob: 92.6%",
      },
      {
        title: "String Methods in Action",
        description: "Clean and process text using various string methods.",
        code: 'data = "  user@example.com  "\nclean = data.strip().lower()\nprint(f"Clean email: {clean}")\n\nsentence = "the quick brown fox"\nwords = sentence.split()\nprint(f"Words: {words}")\ntitled = " ".join(w.capitalize() for w in words)\nprint(f"Titled: {titled}")\n\ncode = "ABC123"\nprint(f"Is alpha: {code.isalpha()}")\nprint(f"Is digit: {code.isdigit()}")\nprint(f"Is alnum: {code.isalnum()}")',
        output:
          "Clean email: user@example.com\nWords: ['the', 'quick', 'brown', 'fox']\nTitled: The Quick Brown Fox\nIs alpha: False\nIs digit: False\nIs alnum: True",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that takes a user's full name and prints it in reverse order (last name first) and all uppercase.",
        starterCode:
          'full_name = input("Enter your full name: ")\n# Process and print reversed uppercase name\n',
        expectedOutput: "SMITH, JOHN",
        hints: [
          "Split the name by spaces using split()",
          "Reverse the resulting list",
          "Use upper() for uppercase",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that checks if a string is a palindrome (reads the same forwards and backwards), ignoring case and spaces.",
        starterCode: 'text = input("Enter text: ")\n# Check if palindrome\n',
        expectedOutput: '"Racecar" is a palindrome: True',
        hints: [
          "Remove spaces with replace()",
          "Convert to lowercase",
          "Compare with reversed string using [::-1]",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that counts vowels (a, e, i, o, u) in a user-provided string. Case-insensitive.",
        starterCode: 'text = input("Enter text: ")\n# Count vowels\n',
        expectedOutput: "Vowel count: 7",
        hints: [
          "Convert to lowercase first",
          "Loop through characters (use a for loop)",
          'Check if char is in "aeiou"',
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Given a sentence, reverse the order of the words but keep each word intact.",
        starterCode:
          'sentence = input("Enter a sentence: ")\n# Reverse word order\n',
        expectedOutput: "World Hello",
        hints: [
          "Split the sentence into words",
          "Reverse the list",
          "Join the reversed list with spaces",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: 'What does "Python"[::-1] return?',
        options: ["Python", "nohtyP", "Pto", "P"],
        answer: "nohtyP",
        explanation:
          '[::-1] reverses the string. "Python" reversed is "nohtyP".',
      },
      {
        type: "fill-blank",
        question: "The method to convert a string to lowercase is ____()",
        answer: "lower",
        explanation:
          "The lower() method returns a new string with all characters converted to lowercase.",
      },
      {
        type: "mcq",
        question: 'What is the result of "  hello  ".strip()?',
        options: ['"hello"', '"  hello  "', '"HELLO"', '" hello "'],
        answer: '"hello"',
        explanation:
          "strip() removes leading and trailing whitespace from a string.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 's = "apple,banana,grape"\nprint(s.split(",")[1])',
        options: ["apple", "banana", "grape", "apple,banana"],
        answer: "banana",
        explanation:
          "split(\",\") returns ['apple', 'banana', 'grape']. Index 1 is 'banana'.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: 's = "Hello"\ns[0] = "J"\nprint(s)',
        options: [
          "Strings are immutable",
          "Index out of range",
          "Wrong print syntax",
          "Nothing is wrong",
        ],
        answer: "Strings are immutable",
        explanation:
          "Strings in Python are immutable — you cannot change a character by assignment. You must create a new string.",
      },
      {
        type: "fill-blank",
        question:
          "In slicing [start:stop:step], the stop index is ____ (inclusive/exclusive)",
        answer: "exclusive",
        explanation:
          "The stop index in slicing is exclusive — it is not included in the result. This matches Python's half-open interval convention.",
      },
      {
        type: "mcq",
        question: 'What does "Hello World".find("o") return?',
        options: ["4", "7", "5", "0"],
        answer: "4",
        explanation:
          'find() returns the index of the first occurrence. "o" first appears at index 4 in "Hello World".',
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'name = "Alice"\nage = 30\nprint(f"{name} is {age} years old.")',
        options: [
          "Alice is 30 years old.",
          "{name} is {age} years old.",
          "name is age years old.",
          "Alice is {age} years old.",
        ],
        answer: "Alice is 30 years old.",
        explanation:
          'f-strings evaluate expressions inside {}. {name} is replaced with "Alice" and {age} with "30".',
      },
    ],
    funTask: {
      title: "Mad-Libs Generator",
      description:
        "Create a Mad-Libs generator that asks the user for various words (noun, verb, adjective, etc.) and inserts them into a story template.",
      instructions: [
        "Ask the user for at least 6 different words: a name, a noun, a verb, an adjective, a place, and a number",
        "Create a template story with blanks for each word",
        "Use f-strings or .format() to insert the user's words into the story",
        "Print the completed story in a nicely formatted way",
        "Add a second story template for variety",
      ],
      starterCode:
        '# Mad-Libs Generator\n# Collect words from user\nname = input("Enter a name: ")\nnoun = input("Enter a noun: ")\nverb = input("Enter a verb: ")\nadjective = input("Enter an adjective: ")\nplace = input("Enter a place: ")\nnumber = input("Enter a number: ")\n\n# Create your story template\nstory = f"""\nOnce upon a time, {name} went to {place}.\nThey saw a {adjective} {noun} that could {verb}!\nThey watched it for {number} hours.\n"""\n\nprint(story)',
      expectedBehavior:
        "The program collects words from the user and outputs a funny, coherent story with those words inserted.",
      hint: "Use triple-quoted strings for multi-line stories. Collect at least 6-8 different word types for a richer story.",
    },
    xpReward: 140,
  },
  {
    id: "conditionals",
    index: 4,
    title: "Conditionals",
    theory: [
      {
        title: "if/elif/else Statements",
        content:
          "Conditional statements let your program make decisions based on conditions. The if statement evaluates a condition (a boolean expression) and executes a block of code only if it's True. Optionally, elif (short for \"else if\") checks additional conditions if the previous ones were False. The else block runs if none of the conditions were True.\n\nPython uses indentation (4 spaces) to define blocks. The colon (:) after the condition is required. Conditions can be any expression that evaluates to a boolean.\n\nYou can have any number of elif clauses, but only one else (which is optional). The first true condition's block executes and the rest are skipped.",
        codeExample:
          '# Simple if\nage = 18\nif age >= 18:\n    print("You are an adult")\n\n# if-else\nif age >= 21:\n    print("You can drink")\nelse:\n    print("Too young to drink")\n\n# if-elif-else\nscore = 85\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelif score >= 60:\n    grade = "D"\nelse:\n    grade = "F"\nprint(f"Grade: {grade}")',
      },
      {
        title: "Ternary Operator & Nested Conditionals",
        content:
          "The ternary (conditional) expression lets you write if-else in a single line: value_if_true if condition else value_if_false. It's useful for simple conditions but should not be nested deeply as readability suffers.\n\nNested conditionals are if statements inside other if statements. They allow for more complex decision trees. However, deeply nested code (more than 3 levels) becomes hard to read — consider refactoring into separate functions.\n\nLogical operators (and, or, not) can often simplify nested conditionals by combining multiple conditions into a single check.",
        codeExample:
          '# Ternary operator\nage = 20\nstatus = "Adult" if age >= 18 else "Minor"\nprint(status)  # Adult\n\n# Nested conditionals\nx = 15\nif x > 0:\n    if x > 10:\n        if x > 20:\n            print("x is large")\n        else:\n            print("x is medium")\n    else:\n        print("x is small")\nelse:\n    print("x is non-positive")\n\n# Better: combined conditions\nif x > 20:\n    print("x is large")\nelif x > 10:\n    print("x is medium")\nelif x > 0:\n    print("x is small")\nelse:\n    print("x is non-positive")',
      },
      {
        title: "match-case Statement (Python 3.10+)",
        content:
          "The match-case statement (structural pattern matching) is a powerful alternative to long if-elif chains. It matches a value against patterns. Basic syntax: match value: case pattern:. Each case can have a guard (an additional if condition). The wildcard _ matches anything (like else).\n\nmatch-case can match literals, variables, sequences, mappings, and class instances with custom patterns. It's more expressive than traditional switch statements in other languages.\n\nFor simple comparisons, if-elif is still fine. Use match-case when you need to destructure complex data or match against multiple patterns.",
        codeExample:
          '# Basic match-case\ndef describe_value(val):\n    match val:\n        case 0:\n            return "Zero"\n        case 1:\n            return "One"\n        case 2 | 3 | 4:\n            return "Small"\n        case int():\n            return "Integer"\n        case str():\n            return "String"\n        case _:\n            return "Something else"\n\nprint(describe_value(3))   # Small\nprint(describe_value("Hi")) # String\n\n# Match with guard\npoint = (3, 4)\nmatch point:\n    case (0, 0):\n        print("Origin")\n    case (x, 0):\n        print(f"On x-axis at {x}")\n    case (0, y):\n        print(f"On y-axis at {y}")\n    case (x, y) if x == y:\n        print(f"On diagonal at {x},{y}")\n    case _:\n        print("Somewhere else")',
      },
    ],
    examples: [
      {
        title: "Grade Calculator",
        description: "Determine a letter grade based on a numeric score.",
        code: 'score = 88\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelif score >= 60:\n    grade = "D"\nelse:\n    grade = "F"\n\nprint(f"Score: {score}, Grade: {grade}")\n\n# With ternary for pass/fail\npassed = "PASSED" if score >= 60 else "FAILED"\nprint(f"Status: {passed}")',
        output: "Score: 88, Grade: B\nStatus: PASSED",
      },
      {
        title: "Even or Odd with Nested Conditions",
        description:
          "Check if a number is even/odd and also check divisibility by other numbers.",
        code: 'num = 45\n\nif num % 2 == 0:\n    print(f"{num} is even")\nelse:\n    print(f"{num} is odd")\n\nif num % 3 == 0 and num % 5 == 0:\n    print(f"{num} is divisible by both 3 and 5")\nelif num % 3 == 0:\n    print(f"{num} is divisible by 3")\nelif num % 5 == 0:\n    print(f"{num} is divisible by 5")\nelse:\n    print(f"{num} is not divisible by 3 or 5")',
        output: "45 is odd\n45 is divisible by both 3 and 5",
      },
      {
        title: "match-case Day of Week",
        description: "Use match-case to determine the type of day.",
        code: 'day = "Saturday"\n\nmatch day:\n    case "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday":\n        print(f"{day} is a weekday")\n    case "Saturday" | "Sunday":\n        print(f"{day} is a weekend day")\n    case _:\n        print(f"{day} is not a valid day")\n\n# Match numeric range\nvalue = 75\nmatch value:\n    case n if n >= 90:\n        print("Excellent")\n    case n if n >= 70:\n        print("Good")\n    case n if n >= 50:\n        print("Average")\n    case _:\n        print("Needs improvement")',
        output: "Saturday is a weekend day\nGood",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that takes a number and prints whether it is positive, negative, or zero.",
        starterCode:
          'num = float(input("Enter a number: "))\n# Check and print sign\n',
        expectedOutput: "The number is positive",
        hints: [
          "Compare the number to 0",
          "Use if/elif/else for three cases",
          "Handle edge case of exactly 0",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a simple calculator that takes two numbers and an operator (+, -, *, /) and prints the result. Handle division by zero.",
        starterCode:
          'a = float(input("Enter first number: "))\nb = float(input("Enter second number: "))\nop = input("Enter operator (+, -, *, /): ")\n# Calculate and print result\n',
        expectedOutput: "10.0 + 3.0 = 13.0",
        hints: [
          "Use a string variable for the operator",
          "Check the operator with multiple elif conditions",
          "For division, check if b == 0 first",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that asks for a year and prints which Chinese zodiac animal it represents (use a 12-year cycle starting from Rat).",
        starterCode:
          'year = int(input("Enter a year: "))\n# Map year to zodiac animal\nzodiac = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]\n# Calculate index and print\n',
        expectedOutput: "2024 is the Year of the Dragon",
        hints: [
          "The year 2020 was Year of the Rat",
          "Use modulo (%) to find the cycle position",
          "The formula depends on the reference year",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that takes three side lengths and determines what type of triangle they form: equilateral, isosceles, scalene, or invalid.",
        starterCode:
          'a = float(input("Side 1: "))\nb = float(input("Side 2: "))\nc = float(input("Side 3: "))\n# Determine triangle type\n',
        expectedOutput: "The triangle is isosceles",
        hints: [
          "Triangle inequality: sum of any 2 sides must be greater than the third",
          "Equilateral: all sides equal",
          "Isosceles: exactly 2 sides equal",
          "Scalene: all sides different",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does the following code print?",
        code: 'x = 10\nif x > 5:\n    print("A")\nelif x > 8:\n    print("B")\nelse:\n    print("C")',
        options: ["A", "B", "C", "None"],
        answer: "A",
        explanation:
          "x > 5 is True, so the first block executes and the rest of the elif/else is skipped.",
      },
      {
        type: "fill-blank",
        question:
          "The ternary expression syntax is: value_if_true ____ condition ____ value_if_false",
        answer: "if else",
        explanation:
          "Ternary syntax: value_if_true if condition else value_if_false.",
      },
      {
        type: "mcq",
        question: "Which keyword is used for pattern matching in Python 3.10+?",
        options: ["switch", "case", "match", "pattern"],
        answer: "match",
        explanation:
          'Python uses "match" as the keyword for structural pattern matching, introduced in Python 3.10.',
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'result = "Even" if 7 % 2 == 0 else "Odd"\nprint(result)',
        options: ["Even", "Odd", "True", "None"],
        answer: "Odd",
        explanation:
          '7 % 2 == 1, so the condition is False. The else branch returns "Odd".',
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: 'x = 5\nif x == 5:\nprint("x is 5")',
        options: [
          "Missing colon",
          "Wrong indentation",
          "x == 5 is invalid",
          "print() is misspelled",
        ],
        answer: "Wrong indentation",
        explanation:
          "The print statement must be indented under the if block. Python uses indentation to define code blocks.",
      },
      {
        type: "fill-blank",
        question:
          "In a match-case statement, the wildcard pattern that matches anything is ____",
        answer: "_",
        explanation:
          "The underscore _ acts as a wildcard in match-case, matching any value (equivalent to default/else).",
      },
      {
        type: "mcq",
        question: "What is the result of: False or True and False?",
        options: ["True", "False", "None", "Error"],
        answer: "False",
        explanation:
          "and has higher precedence than or. True and False = False, then False or False = False.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'a, b = 0, 1\nif a:\n    print("A")\nelif b:\n    print("B")\nelse:\n    print("C")',
        options: ["A", "B", "C", "A\\nB"],
        answer: "B",
        explanation:
          "a is 0 (falsy), so the if block is skipped. b is 1 (truthy), so the elif block executes.",
      },
    ],
    funTask: {
      title: "Number-Guessing Riddle Bot",
      description:
        'Create a number guessing game where the computer picks a random number (1-100) and the player has to guess it. Give hints like "too high" or "too low". Track attempts and give different messages based on attempt count.',
      instructions: [
        "Generate a random number between 1 and 100",
        "Ask the user to guess the number",
        'If the guess is too high, print "Too high!"',
        'If the guess is too low, print "Too low!"',
        "If correct, congratulate the user and show attempt count",
        'Give different praise based on attempts: "Amazing!" (1-3), "Great job!" (4-7), "You got it!" (8+)',
        "Offer to play again",
      ],
      starterCode:
        '# Number-Guessing Riddle Bot\nimport random\n\nnumber = random.randint(1, 100)\nattempts = 0\nprint("I picked a number between 1 and 100. Can you guess it?")\n\nwhile True:\n    guess = int(input("Your guess: "))\n    attempts += 1\n    # Add guessing logic here\n',
      expectedBehavior:
        "The program generates a random number, gives feedback on each guess, counts attempts, and gives personalized praise when the player guesses correctly.",
      hint: "Use if/elif/else for comparing guesses. Use a while loop or recursion to let the player keep guessing until correct.",
    },
    xpReward: 140,
  },
  {
    id: "loops",
    index: 5,
    title: "Loops",
    theory: [
      {
        title: "The for Loop & range()",
        content:
          'The for loop iterates over a sequence (list, tuple, string, dictionary, set, or range). Unlike many languages, Python\'s for loop is a "for-each" loop: it gives you each element one by one.\n\nThe range() function generates a sequence of numbers. range(stop) gives 0 to stop-1. range(start, stop) gives start to stop-1. range(start, stop, step) uses a custom step. range() is lazy — it generates values on demand.\n\nThe loop variable takes the value of each element in the sequence. You can name it anything meaningful. Use enumerate() when you need both index and value.',
        codeExample:
          '# For loop with list\nfruits = ["apple", "banana", "cherry"]\nfor fruit in fruits:\n    print(f"I like {fruit}")\n\n# range()\nfor i in range(5):\n    print(i, end=" ")  # 0 1 2 3 4\nprint()\n\nfor i in range(2, 10, 2):\n    print(i, end=" ")  # 2 4 6 8\nprint()\n\n# enumerate()\nfor i, fruit in enumerate(fruits):\n    print(f"{i}: {fruit}")',
      },
      {
        title: "The while Loop",
        content:
          "The while loop repeats a block of code as long as its condition is True. It's useful when you don't know in advance how many iterations you need. The condition is checked before each iteration.\n\nBe careful with infinite loops! If the condition never becomes False, the loop runs forever. Use Ctrl+C to interrupt an infinite loop. Always ensure the loop variable is updated inside the loop.\n\nThe while loop can also have an else clause that executes when the condition becomes False (not when break is used). This is less common but useful for search patterns.",
        codeExample:
          '# While loop\ncount = 0\nwhile count < 5:\n    print(f"Count: {count}")\n    count += 1\n\n# While with user input\nimport random\ntarget = random.randint(1, 10)\nguess = None\nwhile guess != target:\n    guess = int(input("Guess (1-10): "))\nprint("Correct!")\n\n# While with else\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nelse:\n    print("Blast off!")',
      },
      {
        title: "break, continue, and else in Loops",
        content:
          "break immediately exits the loop entirely. continue skips the rest of the current iteration and moves to the next one. These work in both for and while loops.\n\nThe else clause on loops is unique to Python. It runs if the loop completed normally (not terminated by break). This is useful for search operations: if you break on finding something, the else block runs only if you didn't find it.\n\nNested loops (loops inside loops) are common for working with 2D data like matrices or grids. Each level can have its own break/continue, but those affect only the innermost loop they're in.",
        codeExample:
          '# break\nfor i in range(10):\n    if i == 5:\n        break\n    print(i, end=" ")  # 0 1 2 3 4\nprint("\\n---")\n\n# continue\nfor i in range(10):\n    if i % 2 == 0:\n        continue\n    print(i, end=" ")  # 1 3 5 7 9\nprint("\\n---")\n\n# Loop with else (no break)\nfor n in range(3):\n    print(n)\nelse:\n    print("Loop completed normally")\n\n# Loop with else (with break)\nfor n in range(3):\n    if n == 1:\n        break\n    print(n)\nelse:\n    print("This won\'t print")',
      },
      {
        title: "Nested Loops",
        content:
          "Nested loops are loops inside other loops. The inner loop completes all its iterations for each iteration of the outer loop. Use them for working with 2D structures: multiplication tables, matrices, grid patterns.\n\nBe mindful of performance — nested loops multiply iteration counts. Two nested loops of 1000 iterations each create 1,000,000 iterations total.\n\nYou can nest any loop type inside any other. For generating patterns (stars, numbers), nested loops are essential: the outer loop handles rows, inner loops handle columns.",
        codeExample:
          '# Multiplication table\nfor i in range(1, 4):\n    for j in range(1, 4):\n        print(f"{i} * {j} = {i * j}", end="\\t")\n    print()  # newline after each row\n\n# Pattern printing\nfor i in range(1, 6):\n    for j in range(i):\n        print("*", end="")\n    print()\n\n# 2D list traversal\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nfor row in matrix:\n    for val in row:\n        print(val, end=" ")\n    print()',
      },
    ],
    examples: [
      {
        title: "Sum of Numbers",
        description:
          "Use a for loop with range() to calculate the sum of numbers from 1 to N.",
        code: 'n = 10\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(f"Sum from 1 to {n}: {total}")\n\n# Using formula\nformula = n * (n + 1) // 2\nprint(f"Using formula: {formula}")',
        output: "Sum from 1 to 10: 55\nUsing formula: 55",
      },
      {
        title: "Guessing Game with while",
        description:
          "A number guessing game using a while loop with attempt tracking.",
        code: 'import random\nsecret = random.randint(1, 20)\nattempts = 0\nprint("Guess the number (1-20)!")\n\nwhile True:\n    guess = int(input("Guess: "))\n    attempts += 1\n    if guess < secret:\n        print("Too low!")\n    elif guess > secret:\n        print("Too high!")\n    else:\n        print(f"Correct! It took {attempts} attempts.")\n        break',
        output:
          "Guess the number (1-20)!\nGuess: 10\nToo low!\nGuess: 15\nToo high!\nGuess: 12\nCorrect! It took 3 attempts.",
      },
      {
        title: "Pattern Printer with Nested Loops",
        description: "Print a pyramid pattern using nested for loops.",
        code: 'rows = 5\nfor i in range(1, rows + 1):\n    # Print spaces\n    for s in range(rows - i):\n        print(" ", end="")\n    # Print stars\n    for j in range(2 * i - 1):\n        print("*", end="")\n    print()',
        output: "    *\n   ***\n  *****\n *******\n*********",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that prints the Fibonacci sequence up to N terms. Each term is the sum of the previous two. Start with 0, 1.",
        starterCode:
          'n = int(input("How many Fibonacci terms? "))\na, b = 0, 1\n# Print Fibonacci sequence\n',
        expectedOutput: "0 1 1 2 3 5 8 13 21 34",
        hints: [
          "Use a for loop with range(n)",
          "Update a, b = b, a + b in each iteration",
          "Start with a=0, b=1",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that prints all prime numbers between 2 and a user-provided limit.",
        starterCode:
          'limit = int(input("Enter upper limit: "))\n# Print all prime numbers\n',
        expectedOutput: "2 3 5 7 11 13 17 19 23",
        hints: [
          "A prime is divisible only by 1 and itself",
          "Use nested loops: outer to check each number, inner to test divisors",
          "You can break early if a divisor is found",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Write a program that takes a number N and prints a diamond pattern of stars with N rows for the top half.",
        starterCode:
          'n = int(input("Enter number of rows: "))\n# Print diamond pattern\n',
        expectedOutput: "  *\n ***\n*****\n ***\n  *",
        hints: [
          "First print the top pyramid (increasing stars)",
          "Then print the bottom inverted pyramid (decreasing stars)",
          "Both use nested loops",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          'Create a program that keeps asking the user for numbers until they type "quit", then prints the sum and average of all entered numbers.',
        starterCode:
          '# Sum calculator with sentinel\nnumbers = []\nwhile True:\n    entry = input("Enter a number (or \"quit\"): ")\n    # Add logic here\n',
        expectedOutput: "Sum: 28.0, Average: 7.0",
        hints: [
          'Use while True with break when "quit" is entered',
          "Collect numbers in a list",
          "Compute sum and average after the loop",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement the Collatz conjecture: starting from any positive integer N, if it's even divide by 2, if odd multiply by 3 and add 1. Print each step until reaching 1. Count the steps.",
        starterCode:
          'n = int(input("Enter starting number: "))\nsteps = 0\n# Implement Collatz sequence\n',
        expectedOutput: "10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1 (6 steps)",
        hints: [
          "Use a while loop that continues while n != 1",
          "Use if/else for even/odd check",
          "Increment a step counter each iteration",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does range(5) generate?",
        options: [
          "0, 1, 2, 3, 4, 5",
          "0, 1, 2, 3, 4",
          "1, 2, 3, 4, 5",
          "0, 1, 2, 3",
        ],
        answer: "0, 1, 2, 3, 4",
        explanation:
          "range(5) generates numbers from 0 to 4 (stop is exclusive). It produces 0, 1, 2, 3, 4.",
      },
      {
        type: "fill-blank",
        question: "The keyword to exit a loop immediately is ____",
        answer: "break",
        explanation:
          "break immediately terminates the innermost enclosing loop, regardless of the loop condition.",
      },
      {
        type: "mcq",
        question: "What does the following code print?",
        code: "for i in range(3):\n    for j in range(2):\n        print(i, j)",
        options: ["3 lines", "6 lines", "5 lines", "2 lines"],
        answer: "6 lines",
        explanation:
          "The outer loop runs 3 times, the inner loop 2 times each iteration: 3 * 2 = 6 total iterations.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'for i in range(5):\n    if i == 3:\n        continue\n    print(i, end=" ")',
        options: ["0 1 2 4", "0 1 2 3 4", "0 1 2 3", "0 1 2"],
        answer: "0 1 2 4",
        explanation:
          "When i is 3, continue skips the print statement. So 3 is not printed.",
      },
      {
        type: "spot-bug",
        question: "What is the problem with this code?",
        code: "x = 0\nwhile x < 5:\n    print(x)",
        options: [
          "Missing colon",
          "Infinite loop",
          "Wrong condition",
          "x not initialized",
        ],
        answer: "Infinite loop",
        explanation:
          "x never changes inside the loop, so x < 5 is always True. The loop runs forever. x should be incremented.",
      },
      {
        type: "fill-blank",
        question:
          "The loop control variable in for loops takes each ____ from the sequence",
        answer: "element",
        explanation:
          "In a for loop, the loop variable sequentially takes the value of each element in the iterable.",
      },
      {
        type: "mcq",
        question: "When does a loop's else clause execute?",
        options: [
          "When the loop ends normally",
          "When break is used",
          "At the start of each iteration",
          "When an error occurs",
        ],
        answer: "When the loop ends normally",
        explanation:
          "A loop's else clause runs when the loop terminates normally (condition becomes False) and not via break.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'for n in range(10, 0, -3):\n    print(n, end=" ")',
        options: ["10 7 4 1", "10 7 4", "10 7 4 1 -2", "9 6 3 0"],
        answer: "10 7 4 1",
        explanation:
          "range(10, 0, -3) starts at 10, goes down by 3, stopping before 0: 10, 7, 4, 1.",
      },
    ],
    funTask: {
      title: "Pattern Printer + Caesar Cipher",
      description:
        "Create a combined tool: (1) A pattern printer that prints various shapes (triangle, square, diamond, hollow shapes) using nested loops, and (2) A Caesar cipher encoder/decoder that shifts letters by a user-specified amount.",
      instructions: [
        "For the pattern printer: let the user choose a shape and size, then print it using nested loops",
        "Include at least 4 patterns: right triangle, pyramid, hollow square, diamond",
        "For the Caesar cipher: take a message and a shift value",
        "Shift each letter forward (A->D with shift 3) for encoding, backward for decoding",
        "Preserve case and non-alphabetic characters unchanged",
        "Present a menu to switch between pattern mode and cipher mode",
      ],
      starterCode:
        '# Pattern Printer + Caesar Cipher\nimport string\n\ndef print_pattern(shape, size):\n    # Add pattern logic\n    pass\n\ndef caesar_cipher(text, shift, mode):\n    # Add cipher logic\n    pass\n\n# Main menu\nprint("1. Pattern Printer")\nprint("2. Caesar Cipher")\nchoice = input("Choose mode: ")\n# Add main logic here\n',
      expectedBehavior:
        "The user can choose between printing patterns or encoding/decoding text using Caesar cipher. Patterns are printed with stars, and the cipher correctly shifts letters.",
      hint: "For patterns, use nested loops. For the cipher, use ord() and chr() to shift characters, or use str.maketrans().",
    },
    xpReward: 160,
    isBossCheckpoint: true,
  },
  {
    id: "lists",
    index: 6,
    title: "Lists",
    theory: [
      {
        title: "List Basics & Indexing",
        content:
          "Lists are ordered, mutable sequences that can hold items of any type. They are created with square brackets: []. Lists are one of the most versatile data structures in Python.\n\nLists use zero-based indexing like strings. Negative indexing also works. Slicing with [start:stop:step] returns a new list containing a subset.\n\nLists are mutable — you can change, add, and remove elements. This is a key difference from strings and tuples. Assignment to an index (lst[0] = new_value) modifies the list in place.",
        codeExample:
          '# List creation\nempty = []\nnumbers = [1, 2, 3, 4, 5]\nmixed = [1, "hello", 3.14, True]\nnested = [[1, 2], [3, 4]]\n\n# Indexing and slicing\nprint(numbers[0])    # 1\nprint(numbers[-1])   # 5\nprint(numbers[1:4])  # [2, 3, 4]\nprint(numbers[::2])  # [1, 3, 5]\n\n# Mutation\nnumbers[0] = 99\nprint(numbers)  # [99, 2, 3, 4, 5]\n\n# Lists are mutable\na = [1, 2, 3]\nb = a\nb[0] = 99\nprint(a)  # [99, 2, 3] (a changed too!)',
      },
      {
        title: "List Methods",
        content:
          "Lists have many built-in methods for manipulation:\n\nAdding: append(item) adds to the end; insert(index, item) inserts at position; extend(iterable) adds all items from another iterable.\n\nRemoving: remove(item) removes first occurrence; pop(index) removes and returns at index (default last); clear() removes all; del lst[index] deletes by index.\n\nSearching: index(item) returns first index; count(item) counts occurrences.\n\nReordering: sort() sorts in place; reverse() reverses in place; sorted() returns new sorted list (function, not method).\n\nCopying: copy() or list[:] creates a shallow copy.",
        codeExample:
          "# Adding elements\nfruits = [\"apple\", \"banana\"]\nfruits.append(\"cherry\")\nprint(fruits)  # ['apple', 'banana', 'cherry']\n\nfruits.insert(1, \"blueberry\")\nprint(fruits)  # ['apple', 'blueberry', 'banana', 'cherry']\n\n# Removing\npopped = fruits.pop()\nprint(popped)  # cherry\nfruits.remove(\"banana\")\nprint(fruits)  # ['apple', 'blueberry']\n\n# Sorting\nnums = [3, 1, 4, 1, 5, 9, 2]\nnums.sort()\nprint(nums)  # [1, 1, 2, 3, 4, 5, 9]\nnums.reverse()\nprint(nums)  # [9, 5, 4, 3, 2, 1, 1]\n\n# Sorting with key\nwords = [\"banana\", \"apple\", \"cherry\", \"date\"]\nwords.sort(key=len)\nprint(words)  # ['date', 'apple', 'banana', 'cherry']",
      },
      {
        title: "List Comprehensions",
        content:
          "List comprehensions provide a concise way to create lists. Basic syntax: [expression for item in iterable if condition]. The if clause is optional.\n\nList comprehensions are generally faster than manual for-loop construction because the iteration is optimized at the C level in CPython. They also make code more readable when the logic is simple.\n\nYou can have nested comprehensions and multiple for clauses: [expr for a in A for b in B] iterates over all pairs. However, avoid making comprehensions too complex — readability matters.",
        codeExample:
          "# Basic comprehension\nsquares = [x**2 for x in range(10)]\nprint(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n\n# With condition\nevens = [x for x in range(20) if x % 2 == 0]\nprint(evens)  # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\n\n# Transforming\nwords = [\"hello\", \"world\", \"python\"]\nuppers = [w.upper() for w in words]\nprint(uppers)  # ['HELLO', 'WORLD', 'PYTHON']\n\n# Nested comprehension\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nflat = [num for row in matrix for num in row]\nprint(flat)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]",
      },
    ],
    examples: [
      {
        title: "List Operations",
        description: "Basic CRUD operations on a shopping list.",
        code: 'shopping = ["milk", "bread", "eggs", "butter"]\nprint("Original:", shopping)\n\n# Add\nshopping.append("cheese")\nshopping.insert(1, "yogurt")\nprint("After adding:", shopping)\n\n# Remove\nshopping.remove("bread")\nitem = shopping.pop(2)\nprint(f"Popped: {item}")\nprint("After removing:", shopping)\n\n# Sort\nshopping.sort()\nprint("Sorted:", shopping)\n\n# Check\nprint("Has milk?", "milk" in shopping)',
        output:
          "Original: ['milk', 'bread', 'eggs', 'butter']\nAfter adding: ['milk', 'yogurt', 'bread', 'eggs', 'butter', 'cheese']\nPopped: eggs\nAfter removing: ['milk', 'yogurt', 'butter', 'cheese']\nSorted: ['butter', 'cheese', 'milk', 'yogurt']\nHas milk? True",
      },
      {
        title: "Working with 2D Lists",
        description:
          "Create and manipulate a matrix (2D list) representing a tic-tac-toe board.",
        code: '# Tic-tac-toe board\nboard = [["-", "-", "-"],\n         ["-", "-", "-"],\n         ["-", "-", "-"]]\n\n# Make some moves\nboard[0][0] = "X"\nboard[1][1] = "O"\nboard[2][2] = "X"\n\n# Print board\nfor row in board:\n    print(" ".join(row))\n\n# Check diagonal\nif board[0][0] == board[1][1] == board[2][2] and board[0][0] != "-":\n    print(f"{board[0][0]} wins diagonally!")',
        output: "X - -\n- O -\n- - X\nX wins diagonally!",
      },
      {
        title: "List Comprehension Examples",
        description: "Use list comprehensions for data transformation.",
        code: 'nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\n# Squares of evens\nresult = [n**2 for n in nums if n % 2 == 0]\nprint("Squares of evens:", result)\n\n# FizzBuzz with comprehension\nfb = ["FizzBuzz" if n % 15 == 0 else "Fizz" if n % 3 == 0 else "Buzz" if n % 5 == 0 else str(n) for n in nums]\nprint("FizzBuzz:", fb)\n\n# Filter names by length\nnames = ["Alice", "Bob", "Charlie", "Diana", "Eve"]\nlong = [name for name in names if len(name) > 3]\nprint("Long names:", long)',
        output:
          "Squares of evens: [4, 16, 36, 64, 100]\nFizzBuzz: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz']\nLong names: ['Alice', 'Charlie', 'Diana']",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a program that takes 5 numbers from the user, stores them in a list, and prints the largest, smallest, and average.",
        starterCode:
          'numbers = []\nfor i in range(5):\n    num = float(input(f"Enter number {i+1}: "))\n    # Add to list\n# Calculate and print\n',
        expectedOutput:
          "Numbers: [10.0, 25.0, 5.0, 30.0, 15.0]\nLargest: 30.0\nSmallest: 5.0\nAverage: 17.0",
        hints: [
          "Use append() to add to list",
          "Use min() and max() built-in functions",
          "Use sum() / len() for average",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a program that removes all duplicates from a list while preserving the original order of first occurrences.",
        starterCode:
          "items = [1, 2, 2, 3, 4, 3, 5, 1, 6, 5]\n# Remove duplicates preserving order\n",
        expectedOutput: "[1, 2, 3, 4, 5, 6]",
        hints: [
          "Create a new empty list for results",
          "Loop through items and check if already in result",
          'Use the "in" operator to check membership',
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement a simple sorting algorithm (bubble sort) that sorts a list of numbers in ascending order.",
        starterCode:
          "nums = [64, 34, 25, 12, 22, 11, 90]\n# Implement bubble sort\n",
        expectedOutput: "[11, 12, 22, 25, 34, 64, 90]",
        hints: [
          "Compare adjacent elements and swap if out of order",
          "Repeat n-1 times",
          "Use a temporary variable or tuple unpacking to swap",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Write a program that takes two lists and returns their intersection (common elements) and union (all unique elements).",
        starterCode:
          "list1 = [1, 2, 3, 4, 5]\nlist2 = [4, 5, 6, 7, 8]\n# Find intersection and union\n",
        expectedOutput: "Intersection: [4, 5]\nUnion: [1, 2, 3, 4, 5, 6, 7, 8]",
        hints: [
          'Use list comprehension with "in" for intersection',
          "Combine lists and convert to set for union",
          "Or use set() operations",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is the result of [1, 2, 3] + [4, 5]?",
        options: [
          "[1, 2, 3, 4, 5]",
          "[5, 7, 8]",
          "Error",
          "[[1, 2, 3], [4, 5]]",
        ],
        answer: "[1, 2, 3, 4, 5]",
        explanation:
          "The + operator concatenates lists, returning a new list with elements from both.",
      },
      {
        type: "fill-blank",
        question: "The method to add an item to the end of a list is ____()",
        answer: "append",
        explanation:
          "list.append(item) adds the item as a single element to the end of the list.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "lst = [1, 2, 3, 4, 5]\nprint(lst[1:4])",
        options: ["[1, 2, 3]", "[2, 3, 4]", "[2, 3, 4, 5]", "[1, 2, 3, 4]"],
        answer: "[2, 3, 4]",
        explanation:
          "Slicing [1:4] starts at index 1 (inclusive) and ends at index 4 (exclusive), giving [2, 3, 4].",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "lst = [1, 2, 3]\nlst.remove(4)\nprint(lst)",
        options: [
          "remove() does not exist",
          "4 is not in the list",
          "Cannot modify a list",
          "Missing parentheses",
        ],
        answer: "4 is not in the list",
        explanation:
          'remove() raises a ValueError if the item is not found in the list. You should check with "in" first.',
      },
      {
        type: "mcq",
        question:
          "What does [x**2 for x in range(5) if x % 2 == 1] evaluate to?",
        options: [
          "[1, 9, 25]",
          "[0, 4, 16]",
          "[1, 4, 9, 16, 25]",
          "[0, 1, 4, 9, 16]",
        ],
        answer: "[1, 9]",
        explanation:
          "x values from range(5) are 0, 1, 2, 3, 4. Those with x%2==1 are 1 and 3. Their squares are 1 and 9.",
      },
      {
        type: "fill-blank",
        question:
          "The method that removes and returns the last item from a list is ____()",
        answer: "pop",
        explanation:
          "pop() without an argument removes and returns the last element. You can also specify an index: pop(i).",
      },
      {
        type: "mcq",
        question: "What is the result of [3, 1, 2].sort()?",
        options: ["[1, 2, 3]", "None", "[3, 1, 2]", "Error"],
        answer: "None",
        explanation:
          "sort() sorts the list in place and returns None. It does not return a new list. To get a new sorted list, use sorted().",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "a = [1, 2, 3]\nb = a.copy()\nb[0] = 99\nprint(a[0], b[0])",
        options: ["1 99", "99 99", "1 1", "99 1"],
        answer: "1 99",
        explanation:
          "copy() creates a shallow copy. Modifying b does not affect a, so a[0] is still 1 and b[0] is 99.",
      },
    ],
    funTask: {
      title: "Shopping List Manager",
      description:
        "Create an interactive shopping list manager that allows the user to add items, remove items, mark items as purchased, view the list sorted by category or name, and save/load the list.",
      instructions: [
        "Display a menu with options: Add, Remove, Mark Purchased, View List, View by Category, Quit",
        "Adding an item requires name, quantity, and category",
        "Removing removes by exact name",
        "Marking purchased toggles a boolean flag",
        "Viewing the list shows all items with their status (purchased/not)",
        "Categories can be: Produce, Dairy, Meat, Bakery, Other",
      ],
      starterCode:
        '# Shopping List Manager\nshopping_list = []\n\ndef display_menu():\n    print("\\n=== SHOPPING LIST MANAGER ===")\n    print("1. Add item")\n    print("2. Remove item")\n    print("3. Mark purchased")\n    print("4. View list")\n    print("5. View by category")\n    print("6. Quit")\n\n# Add your functions here\n\nwhile True:\n    display_menu()\n    choice = input("Choose: ")\n    # Handle choice\n',
      expectedBehavior:
        "The program provides a full interactive shopping list manager where items can be added, removed, marked purchased, and viewed by category.",
      hint: "Use a list of dictionaries to store each item with keys: name, quantity, category, purchased.",
    },
    xpReward: 140,
  },
  {
    id: "tuples-sets",
    index: 7,
    title: "Tuples & Sets",
    theory: [
      {
        title: "Tuples: Immutable Sequences",
        content:
          "Tuples are ordered, immutable sequences created with parentheses (). Like lists, they can hold items of different types. Unlike lists, once created, you cannot change them — no append, remove, or item assignment.\n\nTuples are used for data that should not change (e.g., coordinates, RGB values, database records). They are hashable (if all elements are hashable), so they can be used as dictionary keys — lists cannot.\n\nCreating a single-element tuple requires a trailing comma: (1,). Without the comma, (1) is just an integer. Tuple packing and unpacking is a powerful feature: a, b, c = (1, 2, 3).",
        codeExample:
          '# Tuple creation\npoint = (3, 4)\nrgb = (255, 128, 0)\nempty = ()\nsingle = (5,)  # trailing comma required\n\n# Indexing and slicing\nprint(point[0])    # 3\nprint(point[-1])   # 4\n\n# Immutability\n# point[0] = 10  # TypeError!\n\n# Tuple unpacking\nx, y = point\nprint(f"x={x}, y={y}")  # x=3, y=4\n\n# Swapping with unpacking\na, b = 10, 20\na, b = b, a\nprint(a, b)  # 20 10\n\n# Nested tuples\nmatrix = ((1, 2), (3, 4), (5, 6))\nprint(matrix[1][1])  # 4',
      },
      {
        title: "Sets: Unordered Unique Collections",
        content:
          "Sets are unordered collections of unique, hashable elements. Created with curly braces {} or set(). They do not allow duplicates and do not preserve insertion order (though Python 3.7+ preserves insertion order as an implementation detail).\n\nSets excel at membership testing (O(1) average), removing duplicates, and mathematical set operations: union (|), intersection (&), difference (-), symmetric difference (^).\n\nFrozensets are immutable versions of sets. They can be used as dictionary keys or elements of other sets.",
        codeExample:
          '# Set creation\nfruits = {"apple", "banana", "cherry", "apple"}\nprint(fruits)  # {\'apple\', \'banana\', \'cherry\'} (no duplicates)\n\nempty_set = set()  # Not {} which is empty dict\n\n# Adding and removing\nfruits.add("date")\nfruits.remove("banana")  # Raises KeyError if missing\nfruits.discard("kiwi")   # No error if missing\nprint(fruits)\n\n# Membership testing\nprint("apple" in fruits)  # True\n\n# Removing duplicates from a list\nnames = ["Alice", "Bob", "Alice", "Charlie", "Bob"]\nunique = list(set(names))\nprint(unique)  # [\'Alice\', \'Bob\', \'Charlie\']',
      },
      {
        title: "Set Operations",
        content:
          "Python sets support mathematical set operations with operators or methods:\n\nUnion (| or union()): elements in either set.\nIntersection (& or intersection()): elements in both sets.\nDifference (- or difference()): elements in first but not second.\nSymmetric difference (^ or symmetric_difference()): elements in either set but not both.\n\nSubset/superset checks: issubset(<=), issuperset(>=), proper subset (<), proper superset (>).\n\nSet operations are highly optimized and much faster than manual loops for large collections.",
        codeExample:
          'a = {1, 2, 3, 4, 5}\nb = {4, 5, 6, 7, 8}\n\nprint("Union:", a | b)              # {1, 2, 3, 4, 5, 6, 7, 8}\nprint("Intersection:", a & b)       # {4, 5}\nprint("Difference (a-b):", a - b)   # {1, 2, 3}\nprint("Difference (b-a):", b - a)   # {8, 6, 7}\nprint("Symmetric diff:", a ^ b)     # {1, 2, 3, 6, 7, 8}\n\n# Subset check\nx = {1, 2, 3}\ny = {1, 2, 3, 4, 5}\nprint(x <= y)  # True (x is subset of y)\nprint(y >= x)  # True (y is superset of x)\n\n# Frozen set\nfs = frozenset([1, 2, 3])\nprint(fs)  # frozenset({1, 2, 3})',
      },
    ],
    examples: [
      {
        title: "Tuples for Coordinates",
        description: "Use tuples to represent and manipulate 2D points.",
        code: '# Points as tuples\np1 = (2, 3)\np2 = (5, 7)\n\ndef distance(p, q):\n    return ((p[0] - q[0])**2 + (p[1] - q[1])**2) ** 0.5\n\ndef midpoint(p, q):\n    return ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)\n\nprint(f"Distance: {distance(p1, p2):.2f}")\nprint(f"Midpoint: {midpoint(p1, p2)}")\n\n# Tuple as dictionary key\nlocations = {\n    (40.7128, -74.0060): "New York",\n    (34.0522, -118.2437): "Los Angeles"\n}\nprint(locations[(40.7128, -74.0060)])',
        output: "Distance: 5.00\nMidpoint: (3.5, 5.0)\nNew York",
      },
      {
        title: "Set Operations in Action",
        description: "Use set operations to analyze student enrollments.",
        code: 'python = {"Alice", "Bob", "Charlie", "David"}\njava = {"Charlie", "David", "Eve", "Frank"}\n\nprint("Python students:", python)\nprint("Java students:", java)\n\nprint("Both courses:", python & java)\nprint("Either course:", python | java)\nprint("Python only:", python - java)\nprint("Exactly one course:", python ^ java)\n\n# Check for unique\nall_students = list(python | java)\nprint(f"Total unique students: {len(all_students)}")',
        output:
          "Python students: {'Alice', 'Bob', 'Charlie', 'David'}\nJava students: {'Charlie', 'David', 'Eve', 'Frank'}\nBoth courses: {'Charlie', 'David'}\nEither course: {'Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank'}\nPython only: {'Alice', 'Bob'}\nExactly one course: {'Alice', 'Bob', 'Eve', 'Frank'}\nTotal unique students: 6",
      },
      {
        title: "Removing Duplicates with Set",
        description: "Clean a dataset by removing duplicates using set.",
        code: 'data = [23, 45, 67, 23, 12, 45, 89, 67, 34, 12]\nprint("Original:", data)\n\nunique = list(set(data))\nprint("Unique:", unique)\n\n# Preserve order using dict (or manual loop)\nseen = set()\nordered = []\nfor item in data:\n    if item not in seen:\n        seen.add(item)\n        ordered.append(item)\nprint("Ordered unique:", ordered)',
        output:
          "Original: [23, 45, 67, 23, 12, 45, 89, 67, 34, 12]\nUnique: [34, 67, 45, 12, 89, 23]\nOrdered unique: [23, 45, 67, 12, 89, 34]",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that takes a list of numbers and returns a tuple containing the minimum, maximum, and average.",
        starterCode:
          "numbers = [10, 25, 3, 48, 92, 17, 33]\n# Create a tuple with (min, max, avg)\n",
        expectedOutput: "(3, 92, 32.57)",
        hints: [
          "Use min() and max() built-in functions",
          "Calculate average with sum() / len()",
          "Create a tuple with (min, max, round(avg, 2))",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Given two lists, write a program that finds elements that are in either list but not both (symmetric difference).",
        starterCode:
          "list1 = [1, 2, 3, 4, 5, 6]\nlist2 = [4, 5, 6, 7, 8, 9]\n# Find symmetric difference\n",
        expectedOutput: "[1, 2, 3, 7, 8, 9]",
        hints: [
          "Convert lists to sets",
          "Use the ^ operator for symmetric difference",
          "Convert result back to list",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that checks if two words are anagrams (contain the same letters in different order) using sets and/or tuples.",
        starterCode:
          'word1 = input("First word: ")\nword2 = input("Second word: ")\n# Check if anagrams\n',
        expectedOutput: '"listen" and "silent" are anagrams: True',
        hints: [
          "Sorted characters of both words should be equal as tuples",
          "Use sorted() on each word",
          "Alternatively, use Counter from collections",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that takes a sentence and finds all unique words, then prints them in alphabetical order.",
        starterCode:
          'sentence = input("Enter a sentence: ")\n# Find unique words in alphabetical order\n',
        expectedOutput: "['apple', 'banana', 'cherry', 'date', 'elderberry']",
        hints: [
          "Split the sentence into words with split()",
          "Use set() to get unique words",
          "Use sorted() to sort alphabetically",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What is the correct way to create a tuple with one element containing the integer 5?",
        options: ["(5)", "tuple(5)", "(5,)", "[5]"],
        answer: "(5,)",
        explanation:
          "A single-element tuple requires a trailing comma: (5,). Without it, (5) is just an integer in parentheses.",
      },
      {
        type: "fill-blank",
        question:
          "Sets are ____ collections (ordered/unordered) of unique elements.",
        answer: "unordered",
        explanation:
          "Sets are unordered collections. They do not maintain element order (though Python 3.7+ has ordered set behavior as an implementation detail).",
      },
      {
        type: "mcq",
        question: "What does {1, 2, 3} & {2, 3, 4} return?",
        options: ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "set()"],
        answer: "{2, 3}",
        explanation:
          "The & operator performs set intersection, returning elements that are in both sets: 2 and 3.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "t = (1, 2, 3)\na, b, c = t\nprint(a, b, c)",
        options: ["1 2 3", "(1, 2, 3)", "Error", "None"],
        answer: "1 2 3",
        explanation:
          "Tuple unpacking assigns each element of the tuple to the corresponding variable: a=1, b=2, c=3.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "my_set = {[1, 2], [3, 4]}\nprint(my_set)",
        options: [
          "Lists cannot be set elements",
          "Missing commas",
          "Cannot print sets",
          "Wrong brackets",
        ],
        answer: "Lists cannot be set elements",
        explanation:
          "Set elements must be hashable. Lists are mutable and unhashable, so they cannot be added to a set.",
      },
      {
        type: "fill-blank",
        question:
          "The Python built-in function to create a frozenset is ____()",
        answer: "frozenset",
        explanation:
          "frozenset() creates an immutable version of a set that can be used as dictionary keys or set elements.",
      },
      {
        type: "mcq",
        question: "What does (1, 2) == (2, 1) return?",
        options: ["True", "False", "Error", "None"],
        answer: "False",
        explanation:
          "Tuples are ordered sequences. (1, 2) and (2, 1) have different orderings so they are not equal.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "a = {1, 2, 3, 4, 5}\nb = {1, 2, 3}\nprint(b <= a, a >= b)",
        options: ["True True", "False True", "True False", "False False"],
        answer: "True True",
        explanation:
          "b is a subset of a (b <= a), and a is a superset of b (a >= b). Both are True.",
      },
    ],
    funTask: {
      title: "Vocabulary Analyzer",
      description:
        "Create a program that analyzes a block of text and reports statistics using tuples and sets. Find unique words, word frequencies, common words between multiple texts, and more.",
      instructions: [
        "Take a paragraph of text as input",
        "Split into words and clean punctuation",
        "Count total words and unique words using sets",
        "Find the top 5 most common words",
        "Find words that appear more than once",
        "Identify palindromic words in the text",
        "Report all findings with proper formatting",
      ],
      starterCode:
        '# Vocabulary Analyzer\nimport string\n\ntext = input("Enter a paragraph: ")\n\n# Clean and split\nwords = text.lower().split()\n# Remove punctuation\nwords = [w.strip(string.punctuation) for w in words]\n\n# Your analysis here\nprint(f"Total words: {len(words)}")\nprint(f"Unique words: {len(set(words))}")\n# Add more analysis\n',
      expectedBehavior:
        "The program outputs comprehensive text statistics including total word count, unique words, top frequent words, and special word categories.",
      hint: "Use set() for unique words. Use a dictionary for frequency counting. Use sorted() with key for ordering by frequency.",
    },
    xpReward: 140,
  },
  {
    id: "dictionaries",
    index: 8,
    title: "Dictionaries",
    theory: [
      {
        title: "Dictionary Basics",
        content:
          'Dictionaries (dicts) are mutable, unordered (though ordered by insertion in Python 3.7+) collections of key-value pairs. They are created with curly braces: {"key": "value"}. Keys must be hashable (immutable like strings, numbers, tuples) and unique. Values can be any type.\n\nAccess values with square brackets: d["key"], or use .get() which returns None (or a default) for missing keys. Dictionary comprehensions work like list comprehensions: {k: v for k, v in iterable}.\n\nThe len() function returns the number of key-value pairs. The in operator checks key membership.',
        codeExample:
          '# Creating dictionaries\nstudent = {\n    "name": "Alice",\n    "age": 20,\n    "grade": "A",\n    "subjects": ["Math", "Physics"]\n}\n\n# Accessing\nprint(student["name"])  # Alice\nprint(student.get("age"))  # 20\nprint(student.get("gpa", "N/A"))  # N/A (default)\n\n# Key membership\nprint("name" in student)  # True\nprint("weight" in student)  # False\n\n# Dictionary comprehension\nsquares = {x: x**2 for x in range(5)}\nprint(squares)  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}\n\n# len\nprint(len(student))  # 4',
      },
      {
        title: "Dictionary Methods & CRUD",
        content:
          'Dictionary CRUD (Create, Read, Update, Delete) operations:\n\nCreate: Assign a new key: d["new_key"] = value.\nRead: Access via d["key"] or d.get("key", default).\nUpdate: Assign to existing key: d["key"] = new_value. Or use .update({key: value}) for multiple.\nDelete: del d["key"], or .pop("key") to remove and return, .popitem() to remove and return last inserted.\n\nOther methods: .keys() returns view of keys, .values() returns values, .items() returns (key, value) tuples. .clear() removes all. .copy() shallow copies. .setdefault(key, default) sets if missing and returns value.',
        codeExample:
          '# CRUD operations\nphonebook = {}\n\n# Create\nphonebook["Alice"] = "555-0101"\nphonebook["Bob"] = "555-0102"\nphonebook["Charlie"] = "555-0103"\nprint(phonebook)\n\n# Read\nprint("Alice:", phonebook["Alice"])\n\n# Update\nphonebook["Alice"] = "555-0199"\nprint("Updated Alice:", phonebook["Alice"])\n\n# Delete\ndel phonebook["Charlie"]\nbob = phonebook.pop("Bob")\nprint("Removed Bob:", bob)\nprint("After delete:", phonebook)\n\n# Iteration\nfor name, number in phonebook.items():\n    print(f"{name}: {number}")\n\n# Keys, values, items\nprint(phonebook.keys())\nprint(phonebook.values())',
      },
      {
        title: "Nested Dictionaries",
        content:
          'Dictionaries can contain other dictionaries as values, creating hierarchical data structures. This is common for representing complex data like JSON from APIs.\n\nAccess nested values by chaining square brackets: d["key1"]["key2"]. Use .get() with caution for nested access — each level could be missing.\n\nDefaultdict (from collections) is useful for nested dictionaries: it automatically creates default values for missing keys, eliminating KeyError checks.\n\nNested dictionaries can be updated recursively or with .update(). Iterating over nested dictionaries often requires nested loops or recursion.',
        codeExample:
          '# Nested dictionary\ncompany = {\n    "name": "TechCorp",\n    "employees": {\n        "Alice": {"age": 30, "role": "Engineer", "salary": 80000},\n        "Bob": {"age": 25, "role": "Designer", "salary": 65000},\n        "Charlie": {"age": 35, "role": "Manager", "salary": 95000}\n    },\n    "location": "San Francisco"\n}\n\nprint(company["employees"]["Alice"]["role"])  # Engineer\n\n# Update nested\ncompany["employees"]["Alice"]["salary"] = 85000\n\n# Iterate nested\nfor emp_name, emp_data in company["employees"].items():\n    print(f"{emp_name}: {emp_data["role"]} - ${emp_data["salary"]}")\n\n# Safe nested access with .get()\nrole = company.get("employees", {}).get("David", {}).get("role", "Unknown")\nprint(role)  # Unknown',
      },
    ],
    examples: [
      {
        title: "Word Frequency Counter",
        description: "Count how often each word appears in a sentence.",
        code: 'sentence = "the cat and the dog and the bird"\nwords = sentence.split()\n\nfreq = {}\nfor word in words:\n    freq[word] = freq.get(word, 0) + 1\n\nprint(freq)\n\n# Most common word\nmost_common = max(freq, key=freq.get)\nprint(f"Most common: {most_common} ({freq[most_common]} times)")',
        output:
          "{\\'the\\': 3, \\'cat\\': 1, \\'and\\': 2, \\'dog\\': 1, \\'bird\\': 1}\\nMost common: the (3 times)",
      },
      {
        title: "Student Gradebook",
        description: "Manage student grades with nested dictionaries.",
        code: 'grades = {\n    "Alice": {"Math": 95, "Science": 88, "English": 92},\n    "Bob": {"Math": 78, "Science": 85, "English": 80},\n    "Charlie": {"Math": 92, "Science": 91, "English": 89}\n}\n\n# Add new student\ngrades["Diana"] = {"Math": 87, "Science": 93, "English": 90}\n\n# Calculate averages\nfor student, subjects in grades.items():\n    avg = sum(subjects.values()) / len(subjects)\n    print(f"{student}: {avg:.1f}%")\n\n# Subject averages\nfor subject in ["Math", "Science", "English"]:\n    scores = [grades[s][subject] for s in grades]\n    print(f"{subject} avg: {sum(scores)/len(scores):.1f}")',
        output:
          "Alice: 91.7%\\nBob: 81.0%\\nCharlie: 90.7%\\nDiana: 90.0%\\nMath avg: 88.0\\nScience avg: 89.2\\nEnglish avg: 87.8",
      },
      {
        title: "Dictionary Merge & Update",
        description:
          "Combine multiple dictionaries using update() and | operator (Python 3.9+).",
        code: 'dict1 = {"a": 1, "b": 2, "c": 3}\ndict2 = {"b": 20, "d": 4, "e": 5}\n\n# Using update()\nmerged = dict1.copy()\nmerged.update(dict2)\nprint("Using update:", merged)\n\n# Using | operator (Python 3.9+)\nmerged2 = dict1 | dict2\nprint("Using |:", merged2)',
        output:
          "Using update: {'a': 1, 'b': 20, 'c': 3, 'd': 4, 'e': 5}\\nUsing |: {'a': 1, 'b': 20, 'c': 3, 'd': 4, 'e': 5}",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a program that stores phonebook entries. Users can add contacts, look up a number, list all contacts, and delete contacts.",
        starterCode:
          '# Contact Book\nphonebook = {}\n\nwhile True:\n    print("\\n1. Add  2. Lookup  3. List All  4. Delete  5. Quit")\n    choice = input("Choose: ")\n    # Implement operations\n',
        expectedOutput: "Alice: 555-0101\\nBob: 555-0102\\nCharlie: 555-0103",
        hints: [
          "Use dictionary keys as names and values as phone numbers",
          "Check if name exists before adding to avoid overwrite",
          "Use del or pop() for deletion",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a program that takes a sentence and creates a dictionary mapping each letter to its frequency (ignore spaces and punctuation).",
        starterCode:
          'text = input("Enter text: ").lower()\n# Count character frequencies\n',
        expectedOutput:
          "{'h': 1, 'e': 1, 'l': 3, 'o': 2, 'w': 1, 'r': 1, 'd': 1}",
        hints: [
          "Loop through each character",
          "Filter out spaces and punctuation",
          "Use .get(char, 0) + 1 pattern",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that inverts a dictionary (swaps keys and values). If multiple keys have the same value, group them in a list.",
        starterCode:
          'original = {"a": 1, "b": 2, "c": 1, "d": 3, "e": 2}\n# Invert the dictionary\n',
        expectedOutput: "{1: ['a', 'c'], 2: ['b', 'e'], 3: ['d']}",
        hints: [
          "Use a default dict or check if key exists",
          "Append to list when value appears multiple times",
          "Loop through items() of original",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement a simple cache using a dictionary that stores the results of a computationally expensive function and returns cached results for repeated inputs.",
        starterCode:
          'cache = {}\n\ndef expensive_square(n):\n    print(f"Computing square of {n}...")\n    return n ** 2\n\ndef cached_square(n):\n    # Implement caching\n    pass\n\n# Test\nprint(cached_square(5))\nprint(cached_square(5))\nprint(cached_square(10))',
        expectedOutput:
          "Computing square of 5...\\n25\\n25\\nComputing square of 10...\\n100",
        hints: [
          "Check if n is in cache dictionary",
          "If not, call expensive_square and store result",
          "Return from cache if available",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "Which of the following can be a dictionary key?",
        options: ["List", "Dictionary", "Tuple", "Set"],
        answer: "Tuple",
        explanation:
          "Dictionary keys must be hashable (immutable). Tuples are immutable and hashable, making them valid keys.",
      },
      {
        type: "fill-blank",
        question:
          "The method to safely get a value with a default fallback is d.____(key, default)",
        answer: "get",
        explanation:
          "get() returns the value for the key if it exists, otherwise returns the default (None if not specified).",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'd = {"x": 10, "y": 20}\nd["z"] = 30\nprint(len(d))',
        options: ["2", "3", "4", "Error"],
        answer: "3",
        explanation:
          'After adding the key "z", the dictionary has 3 key-value pairs. len(d) returns the count.',
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: 'd = {[1, 2]: "value"}\nprint(d)',
        options: [
          "Lists are unhashable",
          "Wrong print syntax",
          "Missing value",
          "Nothing wrong",
        ],
        answer: "Lists are unhashable",
        explanation:
          "Dictionary keys must be hashable. Lists are mutable and therefore unhashable, causing a TypeError.",
      },
      {
        type: "mcq",
        question: "What does d.keys() return?",
        options: ["A list", "A tuple", "A view object", "A set"],
        answer: "A view object",
        explanation:
          "dict.keys() returns a dynamic view object that reflects changes to the dictionary. It behaves like a set.",
      },
      {
        type: "fill-blank",
        question:
          "To remove a key-value pair and return the value, use d.____(key)",
        answer: "pop",
        explanation:
          "pop(key) removes the key-value pair and returns the value. If the key doesn't exist, it raises KeyError.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'd = {"a": 1, "b": 2, "c": 3}\nfor k in d:\n    print(k, end=" ")',
        options: ["a b c", "1 2 3", "a:1 b:2 c:3", "Error"],
        answer: "a b c",
        explanation:
          "Iterating over a dictionary yields its keys. To get values, iterate over .values() or .items().",
      },
      {
        type: "mcq",
        question: "What happens with dict1 | dict2 in Python 3.9+?",
        options: [
          "Union of keys",
          "Merge dict2 into dict1",
          "Returns new merged dict",
          "Raises error",
        ],
        answer: "Returns new merged dict",
        explanation:
          "The | operator merges two dictionaries, returning a new dictionary. dict2's values overwrite dict1's for common keys.",
      },
    ],
    funTask: {
      title: "Mini Contact Book",
      description:
        "Build a complete interactive contact book that stores names, phone numbers, emails, and multiple addresses using nested dictionaries. Support search by name, list by first letter, and display full contact cards.",
      instructions: [
        "Store contacts as a dictionary of dictionaries",
        "Each contact has: name, phone, email, addresses (list), birthday, notes",
        "Support adding, updating, deleting contacts",
        "Search by name (partial match)",
        "List all contacts sorted by name",
        "List contacts starting with a specific letter",
        "Save contacts to a JSON file and load on startup",
      ],
      starterCode:
        '# Mini Contact Book\nimport json\nimport os\n\ncontacts = {}\n\ndef add_contact():\n    name = input("Name: ")\n    phone = input("Phone: ")\n    email = input("Email: ")\n    address = input("Address: ")\n    contacts[name] = {\n        "phone": phone,\n        "email": email,\n        "addresses": [address],\n        "notes": ""\n    }\n    print(f"Contact {name} added!")\n\n# Add more functions here\n\ndef main():\n    while True:\n        print("\\n=== CONTACT BOOK ===")\n        print("1. Add  2. Search  3. List All  4. By Letter  5. Update  6. Delete  7. Quit")\n        choice = input("Choose: ")\n        # Handle choice\n\nmain()',
      expectedBehavior:
        "The program provides a fully functional contact book with CRUD operations, search, and listing features.",
      hint: 'Use nested dictionaries with the contact name as the outer key. For partial match search, use "in" operator on names.',
    },
    xpReward: 150,
  },
  {
    id: "functions",
    index: 9,
    title: "Functions",
    theory: [
      {
        title: "Function Basics & Parameters",
        content:
          'Functions are reusable blocks of code defined with def. They take parameters, execute a block, and optionally return a value with return. If no return is specified, the function returns None.\n\nParameters can have default values: def greet(name, greeting="Hello"). Default parameters are evaluated once at definition time, so avoid mutable defaults like empty lists.\n\nArguments can be passed positionally (in order) or by keyword (by name). Positional arguments must come before keyword arguments in a call.\n\nDocstrings (triple-quoted strings right after the def line) document what the function does. They are accessible via help() or .__doc__.',
        codeExample:
          '# Basic function\ndef greet(name):\n    """Greet a person by name."""\n    return f"Hello, {name}!"\n\nprint(greet("Alice"))  # Hello, Alice!\n\n# Default parameters\ndef power(base, exp=2):\n    return base ** exp\n\nprint(power(5))    # 25\nprint(power(5, 3)) # 125\n\n# Keyword arguments\ndef describe_person(name, age, city):\n    return f"{name} is {age} years old from {city}"\n\nprint(describe_person(age=25, city="NYC", name="Bob"))\n\n# Docstring\nprint(greet.__doc__)  # Greet a person by name.',
      },
      {
        title: "*args, **kwargs, and Scope",
        content:
          "*args collects extra positional arguments into a tuple. **kwargs collects extra keyword arguments into a dictionary. The names args and kwargs are convention — any name after * or ** works.\n\nVariable scope determines where a variable is accessible. Variables defined inside a function are local. Variables defined outside are global. Python looks up variables in LEGB order: Local, Enclosing, Global, Built-in.\n\nThe global keyword lets you modify a global variable inside a function. The nonlocal keyword works with nested functions to access the enclosing function's variables.",
        codeExample:
          '# *args\ndef sum_all(*args):\n    return sum(args)\n\nprint(sum_all(1, 2, 3, 4, 5))  # 15\n\n# **kwargs\ndef print_info(**kwargs):\n    for key, value in kwargs.items():\n        print(f"{key}: {value}")\n\nprint_info(name="Alice", age=25, city="NYC")\n\n# Scope\nglobal_var = 10\n\ndef outer():\n    enclosing_var = 20\n    def inner():\n        local_var = 30\n        nonlocal enclosing_var\n        enclosing_var = 40\n        return local_var + enclosing_var + global_var\n    return inner()\n\nprint(outer())  # 30 + 40 + 10 = 80\n\n# Global keyword\ncounter = 0\ndef increment():\n    global counter\n    counter += 1\n\nincrement()\nprint(counter)  # 1',
      },
      {
        title: "Lambda Functions & Higher-Order Functions",
        content:
          "Lambda functions are anonymous, single-expression functions created with lambda args: expression. They are useful as arguments to higher-order functions like map(), filter(), sorted().\n\nHigher-order functions take functions as arguments or return them:\n- map(func, iterable): applies func to each element\n- filter(func, iterable): keeps elements where func returns True\n- sorted(iterable, key=func): sorts by key function\n- reduce(func, iterable): cumulatively applies func (from functools)\n\nFunctions are first-class objects in Python: you can assign them to variables, pass them as arguments, and return them from other functions.",
        codeExample:
          '# Lambda\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n\n# map()\nnumbers = [1, 2, 3, 4, 5]\nsquared = list(map(lambda x: x**2, numbers))\nprint(squared)  # [1, 4, 9, 16, 25]\n\n# filter()\nevens = list(filter(lambda x: x % 2 == 0, numbers))\nprint(evens)  # [2, 4]\n\n# sorted() with key\nstudents = [("Alice", 85), ("Bob", 92), ("Charlie", 78)]\nsorted_students = sorted(students, key=lambda s: s[1], reverse=True)\nprint(sorted_students)  # [(Bob, 92), (Alice, 85), (Charlie, 78)]\n\n# Function as argument\ndef apply(func, value):\n    return func(value)\n\nprint(apply(lambda x: x * 2, 10))  # 20',
      },
    ],
    examples: [
      {
        title: "Calculator Functions",
        description: "Define basic calculator operations as functions.",
        code: 'def add(a, b): return a + b\ndef subtract(a, b): return a - b\ndef multiply(a, b): return a * b\ndef divide(a, b):\n    if b == 0:\n        return "Cannot divide by zero"\n    return a / b\n\ndef calculate(a, b, operation):\n    ops = {\n        "+": add,\n        "-": subtract,\n        "*": multiply,\n        "/": divide\n    }\n    func = ops.get(operation)\n    if func:\n        return func(a, b)\n    return "Invalid operation"\n\nprint(calculate(10, 5, "+"))\nprint(calculate(10, 5, "*"))\nprint(calculate(10, 0, "/"))',
        output: "15\\n50\\nCannot divide by zero",
      },
      {
        title: "*args and **kwargs in Action",
        description: "Create a flexible greeting function that formats names.",
        code: 'def create_greeting(greeting, *names, **options):\n    punctuation = options.get("punct", "!")\n    uppercase = options.get("uppercase", False)\n    \n    result = f"{greeting}"\n    for name in names:\n        if uppercase:\n            name = name.upper()\n        result += f", {name}"\n    result += punctuation\n    return result\n\nprint(create_greeting("Hello", "Alice", "Bob"))\nprint(create_greeting("Hi", "Charlie", "Diana", punct="."))\nprint(create_greeting("Hey", "Eve", uppercase=True))\nprint(create_greeting("Yo"))',
        output: "Hello, Alice, Bob!\\nHi, Charlie, Diana.\\nHey, EVE!\\nYo!",
      },
      {
        title: "Using map, filter, and reduce",
        description: "Process a list of numbers using functional programming.",
        code: 'from functools import reduce\n\nnums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\n# Square each number\nsquared = list(map(lambda x: x**2, nums))\nprint("Squared:", squared)\n\n# Keep only even numbers\neven_nums = list(filter(lambda x: x % 2 == 0, nums))\nprint("Evens:", even_nums)\n\n# Multiply all numbers together\nproduct = reduce(lambda x, y: x * y, nums)\nprint("Product:", product)\n\n# Chain: square evens, then sum\nresult = sum(map(lambda x: x**2, filter(lambda x: x % 2 == 0, nums)))\nprint("Sum of squares of evens:", result)',
        output:
          "Squared: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\\nEvens: [2, 4, 6, 8, 10]\\nProduct: 3628800\\nSum of squares of evens: 220",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a function is_palindrome(s) that returns True if the string s is a palindrome (same forwards and backwards, ignoring case and non-alphanumeric characters).",
        starterCode:
          'def is_palindrome(s):\n    # Your code here\n    pass\n\n# Test\nprint(is_palindrome("Racecar"))\nprint(is_palindrome("A man, a plan, a canal: Panama"))\nprint(is_palindrome("hello"))',
        expectedOutput: "True\\nTrue\\nFalse",
        hints: [
          "Filter to keep only alphanumeric characters",
          "Convert to lowercase",
          "Compare with reversed version [::-1]",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a function fibonacci(n) that returns the nth Fibonacci number using iteration (not recursion). fib(0)=0, fib(1)=1.",
        starterCode:
          'def fibonacci(n):\n    # Return nth Fibonacci number\n    pass\n\n# Test\nfor i in range(10):\n    print(fibonacci(i), end=" ")',
        expectedOutput: "0 1 1 2 3 5 8 13 21 34",
        hints: [
          "Handle base cases n=0 and n=1",
          "Use a loop to build up to n",
          "Track the last two values",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a function count_vowels(s) that returns the number of vowels (a, e, i, o, u) in a string, case-insensitively. Then use it with map() on a list of strings.",
        starterCode:
          'def count_vowels(s):\n    # Count vowels in string\n    pass\n\nwords = ["hello", "world", "python", "programming"]\n# Use map to count vowels in all words\n',
        expectedOutput: "[2, 1, 1, 3]",
        hints: [
          "Use a for loop or sum() with generator",
          'Check each character against "aeiou"',
          "Convert string to lowercase first",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a function make_adder(n) that returns a lambda function which adds n to its argument. This is a classic closure example.",
        starterCode:
          "def make_adder(n):\n    # Return a lambda that adds n\n    pass\n\nadd5 = make_adder(5)\nadd10 = make_adder(10)\nprint(add5(3))\nprint(add10(3))",
        expectedOutput: "8\\n13",
        hints: [
          "Return a lambda function that captures n",
          "Lambda syntax: lambda x: x + n",
          "The closure remembers the value of n",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Implement a function filter_by_type(data, dtype) that takes a list of mixed types and returns only elements of the specified type using filter() and lambda.",
        starterCode:
          'def filter_by_type(data, dtype):\n    # Filter elements by type\n    pass\n\nmixed = [1, "hello", 3.14, True, "world", 42, 2.71]\nprint(filter_by_type(mixed, str))\nprint(filter_by_type(mixed, int))\nprint(filter_by_type(mixed, float))',
        expectedOutput: "['hello', 'world']\\n[1, 42]\\n[3.14, 2.71]",
        hints: [
          "Use filter() with a lambda",
          "Compare types with isinstance(item, dtype)",
          "Convert filter object to list",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What does a function return if there is no return statement?",
        options: ["0", "False", "None", "Empty string"],
        answer: "None",
        explanation:
          "Functions without a return statement implicitly return None.",
      },
      {
        type: "fill-blank",
        question:
          "The special syntax ____ collects extra positional arguments into a tuple.",
        answer: "*args",
        explanation:
          "*args allows a function to accept any number of positional arguments, collected as a tuple.",
      },
      {
        type: "mcq",
        question: "What is the LEGB scope order?",
        options: [
          "Local, Enclosing, Global, Built-in",
          "Local, Global, Enclosing, Built-in",
          "Built-in, Global, Enclosing, Local",
          "Global, Enclosing, Local, Built-in",
        ],
        answer: "Local, Enclosing, Global, Built-in",
        explanation:
          "Python resolves variable names in this order: Local, then Enclosing functions, then Global, then Built-in.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def func(a, b=2, c=3):\n    return a + b + c\n\nprint(func(1))",
        options: ["6", "1", "4", "Error"],
        answer: "6",
        explanation:
          "a gets 1, b defaults to 2, c defaults to 3. 1 + 2 + 3 = 6.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "def append_to(n, lst=[]):\n    lst.append(n)\n    return lst\n\nprint(append_to(1))\nprint(append_to(2))",
        options: [
          "Cannot modify list in function",
          "Default mutable argument is shared across calls",
          "Missing return",
          "append() does not exist",
        ],
        answer: "Default mutable argument is shared across calls",
        explanation:
          "Default arguments are evaluated once at definition time. The same list is used across all calls, causing unexpected behavior.",
      },
      {
        type: "fill-blank",
        question:
          "A function defined inside another function is called a ____ function.",
        answer: "nested",
        explanation:
          "Nested functions (or inner functions) are defined inside another function and can access the enclosing function's variables.",
      },
      {
        type: "mcq",
        question: "Which keyword returns a value from a function?",
        options: ["yield", "return", "give", "output"],
        answer: "return",
        explanation:
          "The return keyword exits a function and optionally passes a value back to the caller.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "x = 10\ndef change():\n    x = 20\nchange()\nprint(x)",
        options: ["10", "20", "Error", "None"],
        answer: "10",
        explanation:
          "The x inside the function is a local variable. It does not affect the global x. The global x remains 10.",
      },
    ],
    funTask: {
      title: "Calculator Engine",
      description:
        "Build a full-featured calculator engine using functions. Support basic operations, memory functions, operation history, and the ability to chain operations.",
      instructions: [
        "Create functions for: add, subtract, multiply, divide, power, sqrt, modulus",
        "Store a history of all operations performed",
        "Implement memory functions: store, recall, clear",
        "Allow chaining: e.g., 5 + 3 * 2 - 1",
        "Handle errors gracefully (division by zero, invalid input)",
        "Present an interactive menu to the user",
      ],
      starterCode:
        '# Calculator Engine\nimport math\n\nhistory = []\nmemory = None\n\ndef add(a, b): return a + b\ndef subtract(a, b): return a - b\ndef multiply(a, b): return a * b\ndef divide(a, b):\n    if b == 0:\n        return "Error: Division by zero"\n    return a / b\ndef power(a, b): return a ** b\ndef modulus(a, b):\n    if b == 0:\n        return "Error: Mod by zero"\n    return a % b\ndef sqrt(a):\n    if a < 0:\n        return "Error: Negative sqrt"\n    return math.sqrt(a)\n\n# Add more features here\n\nprint("=== Calculator Engine ===")\nprint("Operations: +, -, *, /, **, %, sqrt")\nprint("Memory: m+, mr, mc")\nprint("Type \\"history\\" to see history, \\"quit\\" to exit")\n# Interactive loop\n',
      expectedBehavior:
        "The calculator supports basic arithmetic, memory operations, history tracking, and handles errors with informative messages.",
      hint: "Use a dictionary mapping operator strings to functions. Store history as a list of dictionaries. Use a main loop with input parsing.",
    },
    xpReward: 160,
    isBossCheckpoint: true,
  },
  {
    id: "recursion",
    index: 10,
    title: "Recursion",
    theory: [
      {
        title: "What is Recursion?",
        content:
          "Recursion is a technique where a function calls itself to solve a smaller instance of the same problem. Every recursive function needs two parts:\n\n1. Base case: the simplest version of the problem that can be solved directly without further recursion.\n2. Recursive case: breaks the problem into a smaller instance and calls itself on that smaller instance.\n\nWithout a proper base case, you get infinite recursion (Python limits this with a recursion depth of about 1000, raising RecursionError).\\n\\nRecursion is elegant for problems that have a naturally recursive structure: tree traversal, divide-and-conquer algorithms, mathematical sequences like factorial and Fibonacci.",
        codeExample:
          "# Factorial: n! = n * (n-1)!\ndef factorial(n):\n    # Base case\n    if n <= 1:\n        return 1\n    # Recursive case\n    return n * factorial(n - 1)\n\nprint(factorial(5))  # 120\n\n# Visualizing the calls:\n# factorial(5)\n# = 5 * factorial(4)\n# = 5 * 4 * factorial(3)\n# = 5 * 4 * 3 * factorial(2)\n# = 5 * 4 * 3 * 2 * factorial(1)\n# = 5 * 4 * 3 * 2 * 1\n# = 120",
      },
      {
        title: "Recursion vs Iteration",
        content:
          "Any recursive solution can be implemented iteratively (using loops), and vice versa. Recursion often produces cleaner, more readable code for problems with a recursive nature. Iteration is typically more memory-efficient because it doesn't create new stack frames.\n\nEach recursive call adds a new frame to the call stack. Deep recursion can cause stack overflow. Iteration uses constant stack space.\n\nTail recursion is a special form where the recursive call is the last operation in the function. Python does not optimize tail recursion, so it doesn't gain performance benefits over regular recursion.\n\nGuideline: use recursion for problems with a natural recursive structure (trees, divide-and-conquer), and iteration for simple loops or when stack depth is a concern.",
        codeExample:
          '# Recursive vs Iterative Fibonacci\n# Recursive (elegant but slow for large n)\ndef fib_recursive(n):\n    if n <= 1:\n        return n\n    return fib_recursive(n - 1) + fib_recursive(n - 2)\n\n# Iterative (efficient)\ndef fib_iterative(n):\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n\nprint(f"Recursive fib(10): {fib_recursive(10)}")\nprint(f"Iterative fib(10): {fib_iterative(10)}")\n\n# Recursive sum\ndef sum_recursive(lst):\n    if not lst:\n        return 0\n    return lst[0] + sum_recursive(lst[1:])\n\nprint(f"Recursive sum: {sum_recursive([1, 2, 3, 4, 5])}")',
      },
      {
        title: "Advanced Recursion Patterns",
        content:
          "Multiple recursion: when a function makes more than one recursive call (like tree traversal or Fibonacci). This can lead to exponential time complexity if not optimized with memoization.\n\nMemoization (top-down dynamic programming) caches results of expensive recursive calls to avoid recomputation. Use a dictionary or lru_cache from functools.\n\nDivide and conquer: break a problem into subproblems, solve each recursively, and combine results. Examples: merge sort, quicksort, binary search.\n\nBacktracking: a refinement of recursion where you try partial solutions and abandon (backtrack) when they can't lead to a valid solution. Used in puzzles like N-Queens, Sudoku, maze solving.",
        codeExample:
          'from functools import lru_cache\n\n# Fibonacci with memoization\n@lru_cache(maxsize=None)\ndef fib_memo(n):\n    if n <= 1:\n        return n\n    return fib_memo(n - 1) + fib_memo(n - 2)\n\nprint(f"Memoized fib(50): {fib_memo(50)}")\n\n# Binary search (divide and conquer)\ndef binary_search(arr, target, low, high):\n    if low > high:\n        return -1  # Not found\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        return mid\n    elif arr[mid] < target:\n        return binary_search(arr, target, mid + 1, high)\n    else:\n        return binary_search(arr, target, low, mid - 1)\n\narr = [1, 3, 5, 7, 9, 11, 13, 15]\nprint(f"Index of 9: {binary_search(arr, 9, 0, len(arr) - 1)}")\n\n# Power function (divide and conquer)\ndef power_rec(base, exp):\n    if exp == 0:\n        return 1\n    if exp % 2 == 0:\n        half = power_rec(base, exp // 2)\n        return half * half\n    return base * power_rec(base, exp - 1)\n\nprint(f"2^10 = {power_rec(2, 10)}")',
      },
    ],
    examples: [
      {
        title: "Sum of Digits",
        description: "Use recursion to sum the digits of a number.",
        code: "def sum_digits(n):\n    if n < 10:\n        return n\n    return n % 10 + sum_digits(n // 10)\n\nprint(sum_digits(1234))  # 1+2+3+4 = 10\nprint(sum_digits(999))   # 9+9+9 = 27\nprint(sum_digits(5))     # 5",
        output: "10\n27\n5",
      },
      {
        title: "Tower of Hanoi",
        description: "Solve the classic Tower of Hanoi puzzle recursively.",
        code: 'def hanoi(n, source, target, auxiliary):\n    if n == 1:\n        print(f"Move disk 1 from {source} to {target}")\n        return\n    hanoi(n - 1, source, auxiliary, target)\n    print(f"Move disk {n} from {source} to {target}")\n    hanoi(n - 1, auxiliary, target, source)\n\nhanoi(3, "A", "C", "B")',
        output:
          "Move disk 1 from A to C\nMove disk 2 from A to B\nMove disk 1 from C to B\nMove disk 3 from A to C\nMove disk 1 from B to A\nMove disk 2 from B to C\nMove disk 1 from A to C",
      },
      {
        title: "Flatten Nested List",
        description: "Recursively flatten a deeply nested list.",
        code: "def flatten(nested):\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\nnested = [1, [2, [3, 4], 5], [6, 7], 8]\nprint(flatten(nested))\n\n# List comprehension with recursion (no, but we can use a generator)\ndef flatten_gen(nested):\n    for item in nested:\n        if isinstance(item, list):\n            yield from flatten_gen(item)\n        else:\n            yield item\n\nprint(list(flatten_gen(nested)))",
        output: "[1, 2, 3, 4, 5, 6, 7, 8]\n[1, 2, 3, 4, 5, 6, 7, 8]",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a recursive function to calculate the greatest common divisor (GCD) of two numbers using Euclid's algorithm.",
        starterCode:
          "def gcd(a, b):\n    # Base case: if b is 0, return a\n    # Recursive case: gcd(b, a % b)\n    pass\n\nprint(gcd(48, 18))\nprint(gcd(56, 98))\nprint(gcd(17, 5))",
        expectedOutput: "6\n14\n1",
        hints: [
          "Euclid's algorithm: gcd(a, b) = a if b == 0, else gcd(b, a % b)",
          "The modulo operation reduces the problem size",
          "Works for positive integers",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a recursive function to reverse a string without using [::-1] or reversed().",
        starterCode:
          'def reverse_string(s):\n    # Recursively reverse the string\n    pass\n\nprint(reverse_string("hello"))\nprint(reverse_string("Python"))\nprint(reverse_string("a"))',
        expectedOutput: "olleh\nnohtyP\na",
        hints: [
          "Base case: empty string or single char returns itself",
          "Recursive case: last char + reverse of string without last char",
          "Use s[-1] + reverse_string(s[:-1])",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement a recursive binary search function that returns the index of the target in a sorted list, or -1 if not found.",
        starterCode:
          "def binary_search(arr, target, low=0, high=None):\n    # Recursive binary search\n    pass\n\narr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72]\nprint(binary_search(arr, 23))\nprint(binary_search(arr, 5))\nprint(binary_search(arr, 99))",
        expectedOutput: "5\n1\n-1",
        hints: [
          "Base case: if low > high, return -1",
          "Calculate mid = (low + high) // 2",
          "Recurse on left or right half based on comparison",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Write a recursive function to generate all permutations of a string.",
        starterCode:
          'def permutations(s):\n    # Return list of all permutations\n    pass\n\nprint(permutations("ab"))\nprint(permutations("abc"))',
        expectedOutput:
          "['ab', 'ba']\n['abc', 'acb', 'bac', 'bca', 'cab', 'cba']",
        hints: [
          "Base case: single character returns [char]",
          "Recursive case: for each char, prepend it to permutations of remaining chars",
          "Use nested loops",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is the base case in a recursive function?",
        options: [
          "The first recursive call",
          "The condition that stops recursion",
          "The return value",
          "The function name",
        ],
        answer: "The condition that stops recursion",
        explanation:
          "The base case defines when the recursion should stop, preventing infinite recursive calls.",
      },
      {
        type: "fill-blank",
        question: "The maximum recursion depth in Python is about ____ frames.",
        answer: "1000",
        explanation:
          "Python has a default recursion limit of about 1000 frames to prevent stack overflow. It can be adjusted with sys.setrecursionlimit().",
      },
      {
        type: "mcq",
        question: "What does factorial(0) return?",
        options: ["0", "1", "None", "Error"],
        answer: "1",
        explanation:
          "By definition, 0! = 1. This is the base case for the factorial function.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)\n\nprint(f(4))",
        options: ["4", "10", "24", "16"],
        answer: "24",
        explanation:
          "f(4) = 4 * f(3) = 4 * 3 * f(2) = 4 * 3 * 2 * f(1) = 4 * 3 * 2 * 1 = 24",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this recursive function?",
        code: "def countdown(n):\n    print(n)\n    countdown(n - 1)\n\ncountdown(5)",
        options: [
          "Missing base case",
          "Wrong variable name",
          "print() not allowed in recursion",
          "Nothing wrong",
        ],
        answer: "Missing base case",
        explanation:
          "There is no base case to stop the recursion. It will run indefinitely and eventually hit the recursion limit.",
      },
      {
        type: "fill-blank",
        question:
          "The optimization technique that caches recursive results is called ____",
        answer: "memoization",
        explanation:
          "Memoization stores results of expensive function calls and returns the cached result when the same inputs occur again.",
      },
      {
        type: "mcq",
        question: "Which is NOT a good use case for recursion?",
        options: [
          "Tree traversal",
          "Simple counter loop",
          "Divide-and-conquer algorithms",
          "Backtracking puzzles",
        ],
        answer: "Simple counter loop",
        explanation:
          "Simple counter loops are better implemented iteratively. Recursion adds overhead and risk of stack overflow for simple iterations.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\n\nprint(power(3, 4))",
        options: ["12", "81", "64", "9"],
        answer: "81",
        explanation:
          "power(3, 4) = 3 * power(3, 3) = 3 * 3 * power(3, 2) = ... = 3 * 3 * 3 * 3 * 1 = 81",
      },
    ],
    funTask: {
      title: "Recursive Directory Tree Viewer",
      description:
        "Create a program that visualizes a simulated directory structure using recursion. The program should display files and folders with indentation, calculate total size, and find the deepest nested folder.",
      instructions: [
        "Create a nested dictionary representing a filesystem (folders can contain files and subfolders)",
        "Write a recursive function to display the tree with proper indentation",
        "Use different symbols for files and folders (e.g., [F] and [D])",
        "Calculate the total size of all files recursively",
        "Find the deepest nesting level in the directory tree",
        "Find all files with a given extension recursively",
      ],
      starterCode:
        '# Recursive Directory Tree Viewer\nimport json\n\n# Simulated file system as nested dict\nfilesystem = {\n    "home": {\n        "user": {\n            "documents": {\n                "report.txt": 1024,\n                "notes.txt": 512,\n                "projects": {\n                    "main.py": 2048,\n                    "utils.py": 1024\n                }\n            },\n            "photos": {\n                "vacation": {\n                    "beach.jpg": 3072,\n                    "sunset.jpg": 2048\n                },\n                "family.jpg": 1536\n            },\n            ".bashrc": 256\n        }\n    }\n}\n\ndef display_tree(node, indent=""):\n    # Recursive display function\n    pass\n\ndef total_size(node):\n    # Recursive size calculation\n    pass\n\ndef find_deepest(node, depth=0):\n    # Recursive depth finder\n    pass\n\n# Your code here\n',
      expectedBehavior:
        "The program displays the directory tree with proper indentation, calculates total size, finds deepest path, and can search by file extension.",
      hint: "Check if a node is a dict (folder) or int (file size). Use recursion to traverse both. Track depth as a parameter for indentation.",
    },
    xpReward: 150,
  },
  {
    id: "error-handling",
    index: 11,
    title: "Error Handling",
    theory: [
      {
        title: "Exceptions and try/except",
        content:
          "Exceptions are errors that occur during program execution. When an exception occurs, Python stops normal execution and searches for an exception handler. If none is found, the program crashes with a traceback.\n\nUse try/except blocks to handle exceptions gracefully. Place code that might raise an exception in the try block, and handle the exception in the except block.\n\nYou can catch specific exception types (like ValueError, TypeError, ZeroDivisionError, FileNotFoundError) or use a bare except (which catches all exceptions — use sparingly).\n\nMultiple except blocks let you handle different exception types with different responses.",
        codeExample:
          '# Basic try/except\ntry:\n    num = int(input("Enter a number: "))\n    result = 10 / num\n    print(f"Result: {result}")\nexcept ValueError:\n    print("That\'s not a valid number!")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\nexcept Exception as e:\n    print(f"Something went wrong: {e}")\nelse:\n    print("No exceptions occurred!")\nfinally:\n    print("This always runs.")',
      },
      {
        title: "else, finally, and raise",
        content:
          "The else block runs if no exception was raised in the try block. It's useful for code that should only execute when the try succeeds.\n\nThe finally block always runs, whether an exception occurred or not. It's typically used for cleanup operations: closing files, releasing resources, etc.\n\nThe raise statement lets you manually throw an exception. You can raise built-in exceptions or custom ones. raise alone re-raises the current exception (useful in exception handlers).\n\nYou can also create custom exception classes by inheriting from Exception.",
        codeExample:
          '# else and finally\ntry:\n    file = open("data.txt", "r")\n    content = file.read()\nexcept FileNotFoundError:\n    print("File not found!")\nelse:\n    print(f"Read {len(content)} characters")\nfinally:\n    print("Cleanup: closing file if open")\n    try:\n        file.close()\n    except NameError:\n        pass\n\n# raise\nage = -5\nif age < 0:\n    raise ValueError("Age cannot be negative!")\n\n# Custom exception\nclass InsufficientFundsError(Exception):\n    def __init__(self, balance, amount):\n        self.balance = balance\n        self.amount = amount\n        super().__init__(f"Insufficient ${balance} to withdraw ${amount}")\n\nraise InsufficientFundsError(100, 200)',
      },
      {
        title: "Exception Hierarchy & Best Practices",
        content:
          "Python exceptions form a hierarchy. BaseException is the root, with Exception being the base for all non-system-exiting exceptions. Common subclasses: ArithmeticError (OverflowError, ZeroDivisionError), LookupError (IndexError, KeyError), OSError (FileNotFoundError, PermissionError), ValueError, TypeError.\n\nBest practices:\n- Catch specific exceptions, not bare excepts\n- Use else for code that should run only on success\n- Use finally for cleanup (or context managers like 'with')\n- Don't use exceptions for control flow\n- Raise specific exceptions with descriptive messages\n- Keep try blocks as small as possible\n- Log exceptions for debugging",
        codeExample:
          '# Best practices example\nimport sys\n\ndef safe_divide(a, b):\n    """Divide two numbers safely."""\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        print("Error: Division by zero", file=sys.stderr)\n        return None\n    except TypeError as e:\n        print(f"Type error: {e}", file=sys.stderr)\n        return None\n    else:\n        # Only runs if no exception\n        print(f"Division successful: {result}")\n        return result\n    finally:\n        print("Division attempt completed")\n\n# Context manager for resource management\n# (covered more in File Handling chapter)\ntry:\n    with open("config.txt", "r") as f:\n        config = f.read()\nexcept FileNotFoundError:\n    print("Using default configuration")\n    config = "{}"',
      },
    ],
    examples: [
      {
        title: "Input Validation",
        description: "Safely get an integer from user input with retry logic.",
        code: 'def get_integer(prompt):\n    while True:\n        try:\n            value = int(input(prompt))\n            return value\n        except ValueError:\n            print("Invalid input! Please enter a whole number.")\n\nage = get_integer("Enter your age: ")\nprint(f"You are {age} years old.")\n\n# Nested exception handling\ntry:\n    num = get_integer("Enter a number: ")\n    result = 100 / num\n    print(f"100 / {num} = {result}")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")',
        output:
          "Enter your age: abc\nInvalid input! Please enter a whole number.\nEnter your age: 25\nYou are 25 years old.\nEnter a number: 0\nCannot divide by zero!",
      },
      {
        title: "Multiple Exception Handling",
        description: "Handle different exceptions with different responses.",
        code: 'def process_data(data):\n    try:\n        # Simulate various operations\n        parsed = int(data)\n        result = 100 / parsed\n        items = [1, 2, 3]\n        value = items[parsed]\n        return f"Success: {value}"\n    except ValueError:\n        return "Error: Cannot convert to integer"\n    except ZeroDivisionError:\n        return "Error: Division by zero"\n    except IndexError:\n        return "Error: Index out of range"\n    except Exception as e:\n        return f"Unexpected error: {type(e).__name__}: {e}"\n\nprint(process_data("abc"))\nprint(process_data("0"))\nprint(process_data("5"))\nprint(process_data("2"))',
        output:
          "Error: Cannot convert to integer\nError: Division by zero\nError: Index out of range\nSuccess: 3",
      },
      {
        title: "Custom Exception & raise",
        description:
          "Define and use custom exceptions for domain-specific errors.",
        code: 'class BankAccount:\n    class InsufficientFunds(Exception):\n        pass\n    \n    def __init__(self, balance):\n        self.balance = balance\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise self.InsufficientFunds(\n                f"Need ${amount} but only have ${self.balance}\"\n            )\n        self.balance -= amount\n        return amount\n    \n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Deposit amount must be positive")\n        self.balance += amount\n\naccount = BankAccount(100)\ntry:\n    account.withdraw(150)\nexcept BankAccount.InsufficientFunds as e:\n    print(f"Withdrawal failed: {e}")\n\naccount.deposit(50)\nprint(f"Balance: ${account.balance}")',
        output:
          "Withdrawal failed: Need $150 but only have $100\nBalance: $150",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a function that safely converts a string to an integer. If conversion fails, return 0. If the string is empty, return None.",
        starterCode:
          'def safe_int(value):\n    # Convert safely\n    pass\n\nprint(safe_int("123"))\nprint(safe_int("abc"))\nprint(safe_int(""))',
        expectedOutput: "123\n0\nNone",
        hints: [
          "Use try/except with ValueError",
          "Check if string is empty first",
          "Return different values for different cases",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          'Create a program that reads a number from the user and divides 100 by it. Handle ValueError (non-numeric input), ZeroDivisionError, and any other exceptions. Use else to print "Division successful" and finally to print "Operation complete".',
        starterCode:
          'try:\n    num = input("Enter a number: ")\n    # Your code here\n    result = 100 / int(num)\n    print(f"Result: {result}")\nexcept ValueError:\n    print("Error: Please enter a valid number")\n# Add more handlers\n',
        expectedOutput: "Result: 25.0\nDivision successful\nOperation complete",
        hints: [
          "Add except for ZeroDivisionError",
          "Add else block for success message",
          "Add finally block for cleanup message",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create nested try/except blocks where the inner block handles a specific exception and re-raises it to the outer block for general handling.",
        starterCode:
          'def process_file(filename):\n    try:\n        # Outer try\n        try:\n            # Inner try - file operations\n            file = open(filename, "r")\n            data = file.read()\n            number = int(data.strip())\n            result = 100 / number\n        except ValueError:\n            print("Inner: Invalid number format")\n            raise  # Re-raise to outer\n        except ZeroDivisionError:\n            print("Inner: Cannot divide by zero")\n            raise\n        else:\n            print(f"Inner success: {result}")\n            return result\n        finally:\n            print("Inner cleanup")\n    except Exception as e:\n        print(f"Outer handler caught: {type(e).__name__}")\n\n# Test with a file containing "abc"\n# Test with a file containing "0"\n# Test with a file containing "10"',
        expectedOutput: "Depends on file content",
        hints: [
          "Use raise without arguments to re-raise",
          "Inner finally runs before outer handler",
          "The outer except catches the re-raised exception",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What block always executes regardless of whether an exception occurred?",
        options: ["try", "except", "else", "finally"],
        answer: "finally",
        explanation:
          "The finally block always executes, whether an exception was raised or not. It's used for cleanup operations.",
      },
      {
        type: "fill-blank",
        question: "The keyword to manually raise an exception is ____",
        answer: "raise",
        explanation:
          "raise triggers an exception. You can raise built-in exceptions, custom exceptions, or re-raise the current exception.",
      },
      {
        type: "mcq",
        question: "When does the else block in a try/except execute?",
        options: [
          "When an exception occurs",
          "When no exception occurs",
          "After finally",
          "Always",
        ],
        answer: "When no exception occurs",
        explanation:
          "The else block runs only if the try block completed without any exception being raised.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'try:\n    print("A")\n    1/0\nexcept:\n    print("B")\nelse:\n    print("C")\nfinally:\n    print("D")',
        options: ["A B D", "A B C D", "A C D", "A D"],
        answer: "A B D",
        explanation:
          '"A" prints, then ZeroDivisionError occurs. "B" prints from the handler. else is skipped (exception occurred). "D" prints from finally.',
      },
      {
        type: "spot-bug",
        question: "What is wrong with this exception handling?",
        code: 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print("Error A")\nexcept Exception:\n    print("Error B")\nexcept:\n    print("Error C")',
        options: [
          "Bare except should be first",
          "Multiple except blocks not allowed",
          "ZeroDivisionError is a subclass of Exception",
          "Nothing wrong",
        ],
        answer: "Bare except should be last",
        explanation:
          "While this code works, best practice says specific exceptions come before general ones. The bare except should always be the last handler.",
      },
      {
        type: "fill-blank",
        question:
          "The base class for all built-in non-system-exiting exceptions is ____",
        answer: "Exception",
        explanation:
          "Exception is the base class for all built-in exceptions that don't cause the interpreter to exit (like SystemExit).",
      },
      {
        type: "mcq",
        question:
          "What happens when you raise the same exception inside an except block?",
        options: [
          "It's ignored",
          "The exception propagates up",
          "Python crashes",
          "It triggers the else block",
        ],
        answer: "The exception propagates up",
        explanation:
          "If you raise (or re-raise) an exception inside an except block, it propagates to the next outer try/except or crashes the program.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'def test():\n    try:\n        return "try"\n    finally:\n        return "finally"\n\nprint(test())',
        options: ["try", "finally", "try\\nfinally", "None"],
        answer: "finally",
        explanation:
          "The finally block's return overrides the try block's return. The function returns \"finally\".",
      },
    ],
    funTask: {
      title: "Robust Data Processor",
      description:
        "Build a robust data processing program that reads a CSV-like text, parses it into records, validates fields, and handles all possible errors gracefully. Generate a detailed error report.",
      instructions: [
        "Define a custom ParsingError exception",
        "Parse lines in format: name,age,email,score",
        "Validate: name is non-empty string, age is positive int, email contains @ and ., score is float 0-100",
        "Collect all errors (don't stop at first error)",
        "Generate a report showing successful records and all errors",
        "Allow retry for invalid input files",
        "Log all operations with timestamps",
      ],
      starterCode:
        '# Robust Data Processor\nfrom datetime import datetime\nimport re\n\nclass ParsingError(Exception):\n    def __init__(self, line_num, field, reason):\n        self.line_num = line_num\n        self.field = field\n        self.reason = reason\n        super().__init__(f"Line {line_num}, Field {field}: {reason}")\n\ndef parse_record(line, line_num):\n    # Parse and validate a single CSV line\n    parts = line.strip().split(",")\n    if len(parts) != 4:\n        raise ParsingError(line_num, "all", f"Expected 4 fields, got {len(parts)}")\n    \n    name, age_str, email, score_str = parts\n    \n    # Validate and convert each field\n    # Add your validation logic here\n    \n    return {"name": name, "age": age, "email": email, "score": score}\n\n# Main processing\nrecords = []\nerrors = []\n\nsample_data = [\n    "Alice,25,alice@mail.com,92.5",\n    "Bob,abc,bob@mail.com,85.0",\n    ",30,charlie@,100",\n    "Diana,28,diana@mail.com,-5",\n    "Eve,22,eve@mail.com,75.5"\n]\n\nfor i, line in enumerate(sample_data, 1):\n    try:\n        record = parse_record(line, i)\n        records.append(record)\n    except ParsingError as e:\n        errors.append(e)\n\n# Generate report\nprint(f"Successfully parsed: {len(records)}")\nprint(f"Errors: {len(errors)}")\nfor err in errors:\n    print(f"  - {err}")\n',
      expectedBehavior:
        "The program parses CSV-like data, validates each field with custom exceptions, collects all errors without crashing, and produces a summary report.",
      hint: "Use multiple try/except blocks within parse_record for different validations. Raise ParsingError with specific field names. Use regex for email validation.",
    },
    xpReward: 150,
  },
  {
    id: "file-handling",
    index: 12,
    title: "File Handling",
    theory: [
      {
        title: "Opening and Reading Files",
        content:
          "File handling in Python is done with the open() function, which returns a file object. The basic syntax: open(filename, mode).\\n\\nModes: 'r' (read - default), 'w' (write - overwrites), 'a' (append), 'x' (exclusive creation), and 'b' (binary), '+' (read/write).\\n\\nReading methods: read() reads entire file as string, readline() reads one line, readlines() reads all lines into a list. You can also iterate over a file object directly for line-by-line processing.\\n\\nThe 'with' statement is the preferred way to work with files. It automatically closes the file when the block exits, even if exceptions occur. Always use 'with' over manual open/close.",
        codeExample:
          '# Writing a file\nwith open("notes.txt", "w") as f:\n    f.write("Hello, World!\\n")\n    f.write("This is a test file.\\n")\n\n# Reading entire file\nwith open("notes.txt", "r") as f:\n    content = f.read()\n    print(content)\n\n# Reading line by line\nwith open("notes.txt", "r") as f:\n    for line in f:\n        print(f"Line: {line.strip()}")\n\n# Using readlines()\nwith open("notes.txt", "r") as f:\n    lines = f.readlines()\n    print(f"Number of lines: {len(lines)}")',
      },
      {
        title: "Writing, Appending, and File Modes",
        content:
          "Writing modes: 'w' overwrites the file if it exists or creates a new one. 'a' appends to the end of the file. 'x' creates a new file but raises FileExistsError if it already exists.\\n\\nBinary mode ('b') is used for non-text files like images, audio, or pickle files. Combine modes: 'wb' for writing binary, 'rb' for reading binary.\\n\\nThe write() method writes a string. writelines() writes a list of strings (no newlines added automatically). Use print(file=file_obj) as an alternative.\\n\\nAlways close files or use 'with'. Unclosed files can cause data loss or resource leaks.",
        codeExample:
          '# Appending to a file\nwith open("notes.txt", "a") as f:\n    f.write("Another line appended.\\n")\n\n# Write multiple lines\nlines = ["Line 1\\n", "Line 2\\n", "Line 3\\n"]\nwith open("notes.txt", "w") as f:\n    f.writelines(lines)\n\n# Using print to write\nwith open("notes.txt", "w") as f:\n    print("Hello via print!", file=f)\n    print("Second line", file=f)\n\n# Binary mode\nwith open("image.png", "rb") as f:\n    data = f.read(100)  # Read first 100 bytes\n    print(f"First 10 bytes: {data[:10]}")',
      },
      {
        title: "JSON I/O",
        content:
          "JSON (JavaScript Object Notation) is the most common format for data exchange. Python's json module makes it easy to serialize (dump) Python objects to JSON and deserialize (load) JSON back to Python objects.\\n\\njson.dump(obj, file) writes JSON to a file. json.load(file) reads JSON from a file. json.dumps(obj) returns JSON string. json.loads(str) parses JSON string.\\n\\nPython types map to JSON: dict -> object, list -> array, str -> string, int/float -> number, True/False -> true/false, None -> null.\\n\\nUse indent parameter for pretty-printing. Use ensure_ascii=False for non-ASCII characters. Use sort_keys=True for sorted keys.",
        codeExample:
          'import json\n\n# Python data\ndata = {\n    "name": "Alice",\n    "age": 25,\n    "skills": ["Python", "JavaScript"],\n    "employed": True,\n    "salary": None\n}\n\n# Write JSON to file\nwith open("data.json", "w") as f:\n    json.dump(data, f, indent=2)\n\n# Read JSON from file\nwith open("data.json", "r") as f:\n    loaded = json.load(f)\n    print(loaded)\n    print(f"Name: {loaded[\'name\']}")\n\n# JSON string\njson_str = json.dumps(data, indent=2)\nprint(json_str)\n\n# Parse JSON string\nparsed = json.loads(\'{"key": "value", "num": 42}\')\nprint(parsed)',
      },
    ],
    examples: [
      {
        title: "File Copy Utility",
        description: "Copy the contents of one file to another.",
        code: 'def copy_file(source, destination):\n    try:\n        with open(source, "r") as src:\n            content = src.read()\n        with open(destination, "w") as dst:\n            dst.write(content)\n        print(f"Copied {source} to {destination}")\n    except FileNotFoundError:\n        print(f"Source file {source} not found")\n    except PermissionError:\n        print("Permission denied")\n\n# Create a test file first\nwith open("source.txt", "w") as f:\n    f.write("Hello!\\nThis will be copied.\\n")\n\ncopy_file("source.txt", "dest.txt")\n\n# Verify\nwith open("dest.txt", "r") as f:\n    print(f.read())',
        output: "Copied source.txt to dest.txt\nHello!\nThis will be copied.\n",
      },
      {
        title: "CSV Reader (Manual)",
        description: "Parse a simple CSV file manually (no csv module).",
        code: 'def parse_csv(filename):\n    records = []\n    with open(filename, "r") as f:\n        headers = f.readline().strip().split(",")\n        for line in f:\n            if line.strip():\n                values = line.strip().split(",")\n                records.append(dict(zip(headers, values)))\n    return records\n\n# Create test CSV\nwith open("people.csv", "w") as f:\n    f.write("name,age,city\\n")\n    f.write("Alice,25,NYC\\n")\n    f.write("Bob,30,LA\\n")\n    f.write("Charlie,35,Chicago\\n")\n\npeople = parse_csv("people.csv")\nfor person in people:\n    print(f"{person[\'name\']} is {person[\'age\']} from {person[\'city\']}")',
        output:
          "Alice is 25 from NYC\nBob is 30 from LA\nCharlie is 35 from Chicago",
      },
      {
        title: "JSON Configuration Manager",
        description: "Load, modify, and save JSON configuration.",
        code: 'import json\n\n# Default config\nconfig = {\n    "theme": "dark",\n    "language": "en",\n    "font_size": 14,\n    "notifications": True,\n    "recent_files": []\n}\n\n# Save config\ndef save_config(config, filename="config.json"):\n    with open(filename, "w") as f:\n        json.dump(config, f, indent=2)\n\n# Load config\ndef load_config(filename="config.json"):\n    try:\n        with open(filename, "r") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return config\n\nsave_config(config)\nloaded = load_config()\nprint(f"Theme: {loaded[\"theme\"]}")\n\n# Modify\nloaded["font_size"] = 16\nloaded["recent_files"].append("main.py")\nsave_config(loaded)\nprint("Config updated")',
        output: "Theme: dark\nConfig updated",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that reads a text file, counts the number of lines, words, and characters, then appends the statistics to the end of the file.",
        starterCode:
          'filename = input("Enter filename: ")\n# Count lines, words, characters\n# Append statistics to file\n',
        expectedOutput:
          "File 'sample.txt' has 5 lines, 42 words, and 210 characters",
        hints: [
          "Use split() to count words",
          "len(content) counts characters",
          "Open in 'a' mode to append results",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          'Create a program that reads a file containing numbers (one per line), calculates the sum, average, min, and max, and writes the results to a new file called "stats.txt".',
        starterCode:
          "# Read numbers from file, compute stats, write to stats.txt\n# Sample file content:\n# 10\n# 25\n# 3\n# 48\n# 92\n",
        expectedOutput: "Sum: 178.0\nAverage: 35.6\nMin: 3.0\nMax: 92.0",
        hints: [
          "Use readlines() to get lines",
          "Convert each line to float",
          "Use built-in sum(), min(), max()",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a program that reads a JSON file containing student records, calculates each student's average grade, adds it to the record, and saves the updated data back to the file.",
        starterCode:
          'import json\n\n# Sample data structure\nstudents = {\n    "students": [\n        {"name": "Alice", "grades": [85, 92, 78]},\n        {"name": "Bob", "grades": [90, 88, 95]},\n        {"name": "Charlie", "grades": [70, 75, 80]}\n    ]\n}\n\n# Save initial data\nwith open("students.json", "w") as f:\n    json.dump(students, f, indent=2)\n\n# Your processing here\n# Read, calculate averages, save back\n',
        expectedOutput: "Successfully processed 3 students",
        hints: [
          "Load JSON with json.load()",
          "Loop through students list",
          "Calculate average with sum()/len()",
          "Save with json.dump(indent=2)",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does the 'w' mode do when opening a file?",
        options: [
          "Writes and appends",
          "Overwrites existing file",
          "Reads the file",
          "Creates exclusive new file",
        ],
        answer: "Overwrites existing file",
        explanation:
          "'w' mode opens the file for writing, truncating (overwriting) it first. If the file doesn't exist, it creates a new one.",
      },
      {
        type: "fill-blank",
        question: "The statement used to automatically close files is ____",
        answer: "with",
        explanation:
          "The 'with' statement creates a context manager that automatically closes the file when the block exits, even on exceptions.",
      },
      {
        type: "mcq",
        question: "What does json.load() return?",
        options: [
          "JSON string",
          "Python object",
          "File object",
          "Dictionary only",
        ],
        answer: "Python object",
        explanation:
          "json.load() reads JSON from a file and returns the corresponding Python object (dict, list, str, etc.).",
      },
      {
        type: "code-output",
        question: "What does this code write to the file?",
        code: "with open('test.txt', 'w') as f:\n    f.write('Hello\\n')\n    f.write('World')",
        options: [
          "Hello\\nWorld",
          "HelloWorld",
          "Hello World",
          "Hello\\nWorld\\n",
        ],
        answer: "Hello\\nWorld",
        explanation:
          "The first write includes \\n (newline), the second doesn't. The file contains exactly 'Hello\\nWorld'.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "f = open('data.txt', 'r')\ncontent = f.read()\n# ... do stuff ...\n# forgot to close",
        options: [
          "File not closed properly",
          "read() not a method",
          "Missing mode string",
          "Nothing wrong",
        ],
        answer: "File not closed properly",
        explanation:
          "The file is opened but never closed, which can cause resource leaks. Always use 'with' or explicitly call f.close().",
      },
      {
        type: "fill-blank",
        question: "To read a file as a list of lines, use the ____() method.",
        answer: "readlines",
        explanation:
          "readlines() reads all lines and returns them as a list of strings, each ending with a newline character.",
      },
      {
        type: "mcq",
        question:
          "What mode opens a file for both reading and writing without truncating?",
        options: ["'rw'", "'r+'", "'w+'", "'a+'"],
        answer: "'r+'",
        explanation:
          "'r+' opens the file for both reading and writing without truncating. The file must exist. 'w+' truncates first.",
      },
      {
        type: "code-output",
        question:
          "What is the output if 'data.json' contains {'key': 'value'}?",
        code: "import json\nwith open('data.json', 'r') as f:\n    data = json.load(f)\nprint(data['key'])",
        options: ["'key'", "value", "'value'", "Error"],
        answer: "value",
        explanation:
          "json.load() parses the JSON into a Python dict. data['key'] accesses the value 'value'.",
      },
    ],
    funTask: {
      title: "Personal Journal with JSON Storage",
      description:
        "Create a personal journal application that stores entries in a JSON file. Each entry has a timestamp, title, content, and mood rating. Support adding, viewing, searching, and deleting entries.",
      instructions: [
        "Store journal entries in a JSON file (entries.json)",
        "Each entry: id, timestamp, title, content, mood (1-5), tags",
        "Add new entries with validation (title required, mood 1-5)",
        "View all entries with formatted dates",
        "Search entries by keyword in title or content",
        "Delete entries by ID",
        "Show statistics: total entries, average mood, most used tag",
      ],
      starterCode:
        '# Personal Journal\nimport json\nfrom datetime import datetime\n\nJOURNAL_FILE = "journal.json"\n\ndef load_entries():\n    try:\n        with open(JOURNAL_FILE, "r") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return []\n\ndef save_entries(entries):\n    with open(JOURNAL_FILE, "w") as f:\n        json.dump(entries, f, indent=2)\n\ndef add_entry():\n    title = input("Title: ")\n    content = input("Content: ")\n    mood = int(input("Mood (1-5): "))\n    tags = input("Tags (comma separated): ").split(",")\n    \n    entry = {\n        "id": len(load_entries()) + 1,\n        "timestamp": datetime.now().isoformat(),\n        "title": title,\n        "content": content,\n        "mood": mood,\n        "tags": [t.strip() for t in tags]\n    }\n    entries = load_entries()\n    entries.append(entry)\n    save_entries(entries)\n    print("Entry added!")\n\n# Add more functions here\n\ndef main():\n    while True:\n        print("\\n=== PERSONAL JOURNAL ===")\n        print("1. Add Entry  2. View All  3. Search  4. Delete  5. Stats  6. Quit")\n        choice = input("Choose: ")\n        # Handle choice\n\nif __name__ == "__main__":\n    main()',
      expectedBehavior:
        "The journal app persists entries to a JSON file, supports CRUD operations, search, and displays statistics.",
      hint: "Use JSON file for persistence. Generate unique IDs based on timestamp or counter. Use list comprehension for search and filtering.",
    },
    xpReward: 150,
  },
  {
    id: "modules-packages",
    index: 13,
    title: "Modules & Packages",
    theory: [
      {
        title: "Importing Modules",
        content:
          "Modules are Python files containing definitions and statements. They help organize code into reusable components. Use import to bring module functionality into your program.\n\nImport styles:\n- import module_name (use module_name.function)\n- from module_name import function (use function directly)\n- from module_name import function as alias (custom name)\n- import module_name as alias (module alias)\n- from module_name import * (imports everything - discouraged)\n\nPython looks for modules in sys.path: current directory, PYTHONPATH, and standard library directories.\n\nA module's __name__ is '__main__' when run directly, or the module name when imported. Use this to conditionally execute code.",
        codeExample:
          '# Different import styles\nimport math\nfrom random import randint\nfrom datetime import datetime as dt\nimport statistics as stats\n\nprint(math.sqrt(16))  # 4.0\nprint(randint(1, 10))  # Random 1-10\nprint(dt.now())  # Current datetime\n\n# Module as script vs import\n# In mymodule.py:\n# def greet(name):\n#     return f"Hello {name}"\n# \n# if __name__ == "__main__":\n#     print(greet("World"))  # Runs only when executed directly\n\n# Import from mymodule\n# from mymodule import greet\n# print(greet("Alice"))',
      },
      {
        title: "The math and random Modules",
        content:
          "math provides mathematical functions and constants: math.pi, math.e, math.sqrt(), math.floor(), math.ceil(), math.sin(), math.cos(), math.log(), math.factorial(), math.gcd(), math.pow().\\n\\nrandom provides random number generation: random.random() (0.0-1.0), random.randint(a, b) (inclusive), random.choice(seq), random.shuffle(lst), random.sample(pop, k), random.uniform(a, b).\\n\\nFor reproducible results, use random.seed(n). This makes random sequences predictable, useful for testing.",
        codeExample:
          'import math\nimport random\n\n# Math module\nprint(f"Pi: {math.pi}")\nprint(f"Square root of 144: {math.sqrt(144)}")\nprint(f"Floor of 3.7: {math.floor(3.7)}")\nprint(f"Ceil of 3.2: {math.ceil(3.2)}")\nprint(f"Factorial of 5: {math.factorial(5)}")\nprint(f"GCD of 48 and 18: {math.gcd(48, 18)}")\n\n# Random module\nprint(f"Random 0-1: {random.random()}")\nprint(f"Random int 1-10: {random.randint(1, 10)}")\n\ncards = ["A", "K", "Q", "J", 10, 9, 8, 7, 6, 5, 4, 3, 2]\nrandom.shuffle(cards)\nprint(f"Shuffled cards: {cards}")\nprint(f"Random choice: {random.choice(cards)}")\nprint(f"Sample of 3: {random.sample(cards, 3)}")\n\n# Seeding\nrandom.seed(42)\nprint(random.random())  # Always 0.639... with seed 42',
      },
      {
        title: "datetime and os Modules",
        content:
          "datetime module provides date and time handling: datetime.now(), datetime(year, month, day), date.today(), timedelta for time differences.\\n\\nKey classes: datetime (date+time), date, time, timedelta, timezone.\\n\\nFormatting: strftime(format) converts datetime to string, strptime(string, format) parses string to datetime. Common codes: %Y (year), %m (month), %d (day), %H (hour), %M (minute), %S (second).\\n\\nos module provides operating system interface: os.getcwd(), os.chdir(), os.listdir(), os.mkdir(), os.remove(), os.path.exists(), os.path.join().\\n\\nos.path handles file paths cross-platform.",
        codeExample:
          'from datetime import datetime, date, timedelta\nimport os\n\n# Datetime\nnow = datetime.now()\nprint(f"Current: {now}")\nprint(f"Year: {now.year}, Month: {now.month}")\n\n# Formatting\nformatted = now.strftime("%Y-%m-%d %H:%M:%S")\nprint(f"Formatted: {formatted}")\n\n# Parsing\nparsed = datetime.strptime("2024-01-15", "%Y-%m-%d")\nprint(f"Parsed: {parsed}")\n\n# Timedelta\ntomorrow = date.today() + timedelta(days=1)\nprint(f"Tomorrow: {tomorrow}")\n\n# OS module\nprint(f"Current dir: {os.getcwd()}")\nprint(f"Files: {os.listdir(\'.\')[:5]}")\nprint(f"Exists: {os.path.exists(\'data.json\')}")\n\n# Path manipulation\npath = os.path.join("folder", "sub", "file.txt")\nprint(f"Path: {path}")\nprint(f"Dir name: {os.path.dirname(path)}")\nprint(f"File name: {os.path.basename(path)}")',
      },
    ],
    examples: [
      {
        title: "Password Generator",
        description:
          "Use random and string modules to generate random passwords.",
        code: 'import random\nimport string\n\ndef generate_password(length=12, use_special=True):\n    chars = string.ascii_letters + string.digits\n    if use_special:\n        chars += string.punctuation\n    return "".join(random.choice(chars) for _ in range(length))\n\nprint(f"Password (8 chars): {generate_password(8)}")\nprint(f"Password (16 chars, no special): {generate_password(16, False)}")\n\n# Multiple passwords\nfor i in range(5):\n    print(f"PW {i+1}: {generate_password(10)}")',
        output:
          "Password (8 chars): aB3#kL9$p\nPassword (16 chars, no special): 7Hj2Km9PqR4WxV1c\nPW 1: X8#mP2$kL9...\n(actual output varies)",
      },
      {
        title: "Date Arithmetic",
        description: "Calculate date differences and future dates.",
        code: 'from datetime import datetime, timedelta\n\n# Days until Christmas\ntoday = datetime.now()\nchristmas = datetime(today.year, 12, 25)\nif christmas < today:\n    christmas = datetime(today.year + 1, 12, 25)\ndelta = christmas - today\nprint(f"Days until Christmas: {delta.days}")\n\n# Calculate age\ndef calculate_age(birth_date):\n    today = date.today()\n    age = today.year - birth_date.year\n    if (today.month, today.day) < (birth_date.month, birth_date.day):\n        age -= 1\n    return age\n\nbirth = datetime(1990, 5, 15)\nage = calculate_age(birth)\nprint(f"Age: {age}")\n\n# Future date\nfuture = today + timedelta(days=30, hours=12)\nprint(f"30 days 12 hours from now: {future}")',
        output:
          "Days until Christmas: 170\nAge: 34\n30 days 12 hours from now: ...",
      },
      {
        title: "File System Explorer",
        description: "Use os module to explore the file system.",
        code: 'import os\n\ndef explore_path(path="."):\n    print(f"Exploring: {os.path.abspath(path)}\\")\n    print(f"Type: {\\"Directory\\" if os.path.isdir(path) else \\"File\\"}")\n    \n    if os.path.isdir(path):\n        items = os.listdir(path)\n        print(f"Contents ({len(items)} items):")\n        for item in items[:10]:\n            full = os.path.join(path, item)\n            size = os.path.getsize(full) if os.path.isfile(full) else 0\n            if os.path.isdir(full):\n                print(f"  [DIR]  {item}")\n            else:\n                print(f"  [FILE] {item} ({size} bytes)")\n\n        if len(items) > 10:\n            print(f"  ... and {len(items) - 10} more")\n\n# Explore current directory\nexplore_path(".")',
        output:
          "Exploring: /current/path\nType: Directory\nContents (15 items):\n  [DIR]  folder1\n  [FILE] file.txt (1024 bytes)\n  ...",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a program that generates random math quiz questions (addition, subtraction, multiplication) using the random module. Ask the user 5 questions and give a score at the end.",
        starterCode:
          'import random\n\nscore = 0\nfor i in range(5):\n    a = random.randint(1, 20)\n    b = random.randint(1, 20)\n    op = random.choice(["+", "-", "*"])\n    # Ask question and check answer\n    print(f"Question {i+1}: {a} {op} {b} = ?")\n    # Your code here\n',
        expectedOutput:
          "Question 1: 15 + 7 = ?\nCorrect!\n...\nFinal score: 4/5",
        hints: [
          'Use eval(f"{a} {op} {b}") or if/elif for answer',
          "Use input() to get user's answer",
          "Convert input to int for comparison",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a program that uses the datetime module to display a calendar for any given month and year, showing days of the week correctly aligned.",
        starterCode:
          'from datetime import datetime, date\n\n# Print calendar for user-provided month/year\nmonth = int(input("Month (1-12): "))\nyear = int(input("Year: "))\n# Print the calendar\n',
        expectedOutput:
          "   July 2024\nMo Tu We Th Fr Sa Su\n 1  2  3  4  5  6  7\n 8  9 10 11 12 13 14\n...",
        hints: [
          "Use date(year, month, 1) to get first day",
          ".weekday() returns 0 for Monday",
          "Use calendar module or manual loops",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a script that uses the os module to rename all files in a directory by adding a prefix (like 'backup_') to each filename.",
        starterCode:
          'import os\n\nprefix = input("Enter prefix: ")\ndirectory = input("Enter directory path: ")\n# Rename all files in directory\n',
        expectedOutput: "Renamed 5 files with prefix 'backup_'",
        hints: [
          "Use os.listdir() to get files",
          "Use os.path.join() for full paths",
          "Use os.rename(old, new) to rename",
          "Filter to only files with os.path.isfile()",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which import style lets you use sqrt() directly without math. prefix?",
        options: [
          "import math",
          "from math import sqrt",
          "import math.sqrt",
          "include math",
        ],
        answer: "from math import sqrt",
        explanation:
          "from math import sqrt brings sqrt into the current namespace so you can call it directly.",
      },
      {
        type: "fill-blank",
        question:
          "The module variable that is '__main__' when a script is run directly is ____",
        answer: "__name__",
        explanation:
          "__name__ is set to '__main__' when the file is executed directly, or the module name when imported.",
      },
      {
        type: "mcq",
        question: "What does random.randint(1, 6) do?",
        options: [
          "Random float 1-6",
          "Random integer 1-6 inclusive",
          "Random integer 1-5",
          "Random number 1 or 6",
        ],
        answer: "Random integer 1-6 inclusive",
        explanation:
          "randint(a, b) returns a random integer N such that a <= N <= b. Both endpoints are inclusive.",
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "import math\nprint(math.floor(3.9))",
        options: ["3", "4", "3.0", "4.0"],
        answer: "3",
        explanation:
          "math.floor(3.9) returns 3 (the greatest integer less than or equal to 3.9).",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "import os\nos.mkdir()",
        options: [
          "mkdir() doesn't exist",
          "Missing path argument",
          "os not imported correctly",
          "mkdir() requires permissions",
        ],
        answer: "Missing path argument",
        explanation:
          "os.mkdir() requires a path argument specifying the directory to create. E.g., os.mkdir('new_folder').",
      },
      {
        type: "fill-blank",
        question: "The format code for year in strftime is ____",
        answer: "%Y",
        explanation:
          "%Y represents the year with century as a zero-padded decimal number (e.g., 2024).",
      },
      {
        type: "mcq",
        question: "What does random.seed(42) do?",
        options: [
          "Starts random at 42",
          "Makes random reproducible",
          "Sets min value to 42",
          "42 is ignored",
        ],
        answer: "Makes random reproducible",
        explanation:
          "random.seed() initializes the random number generator. A fixed seed produces the same sequence of random numbers, useful for testing.",
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "from datetime import timedelta\nd = timedelta(days=1, hours=12)\nprint(d.total_seconds())",
        options: ["129600", "86400", "43200", "216000"],
        answer: "129600",
        explanation:
          "1 day = 86400 seconds, 12 hours = 43200 seconds. Total = 86400 + 43200 = 129600 seconds.",
      },
    ],
    funTask: {
      title: "Crossword Puzzle Generator",
      description:
        "Use the random module to create a simple crossword-style word placement puzzle. Randomly select words from a list, place them on a grid, and let the user guess the words from clues.",
      instructions: [
        "Create a word bank with words and clues (at least 10 pairs)",
        "Write a function to pick random words for the puzzle",
        "Create an empty grid as a list of lists",
        "Place words horizontally or vertically at random positions",
        "Fill empty cells with random letters",
        "Display the grid to the user with clues numbered",
        "Let the user guess each word and check answers",
      ],
      starterCode:
        '# Crossword Puzzle Generator\nimport random\nimport string\n\nWORD_BANK = [\n    ("PYTHON", "A programming language"),\n    ("LIST", "An ordered mutable sequence"),\n    ("DICT", "A key-value collection"),\n    ("LOOP", "Repeats code execution"),\n    ("FUNC", "A reusable block of code"),\n    ("CLASS", "Blueprint for objects"),\n    ("TUPLE", "An immutable sequence"),\n    ("SET", "Unique elements collection"),\n    ("STR", "Text data type"),\n    ("NONE", "Represents absence of value")\n]\n\ndef create_grid(size=10):\n    return [[" " for _ in range(size)] for _ in range(size)]\n\ndef place_word(grid, word):\n    # Try to place a word randomly\n    # Return (row, col, direction) or None\n    pass\n\n# Your puzzle logic here\n\ndef display_grid(grid):\n    for row in grid:\n        print(" ".join(row))\n\n# Main game loop\nsize = 10\ngrid = create_grid(size)\n# Add your game logic\n',
      expectedBehavior:
        "The program generates a crossword puzzle grid with words placed randomly, provides clues, and lets the user guess the words interactively.",
      hint: "Use random.choice() for random words and directions. For placement, try random positions and check if the word fits. Use random.randint() for grid positions.",
    },
    xpReward: 150,
  },
  {
    id: "oop-i",
    index: 14,
    title: "OOP I",
    theory: [
      {
        title: "Classes and Objects",
        content:
          "Object-Oriented Programming (OOP) organizes code around objects that contain data (attributes) and behavior (methods). A class is a blueprint for creating objects. An object is an instance of a class.\\n\\nDefine a class with the class keyword. Class names conventionally use PascalCase. The __init__ method is the constructor — it initializes an object's attributes when the object is created. The first parameter of instance methods is always self, which refers to the current instance.\\n\\nAttributes can be instance-specific (set in __init__ with self) or shared across all instances (class attributes, defined directly in the class body).",
        codeExample:
          '# Class definition\nclass Dog:\n    # Class attribute (shared by all instances)\n    species = "Canis familiaris"\n    \n    def __init__(self, name, age):\n        # Instance attributes (unique to each instance)\n        self.name = name\n        self.age = age\n    \n    # Instance method\n    def bark(self):\n        return f"{self.name} says Woof!"\n    \n    def description(self):\n        return f"{self.name} is {self.age} years old"\n\n# Creating objects (instantiating)\ndog1 = Dog("Buddy", 3)\ndog2 = Dog("Max", 5)\n\n# Accessing attributes and methods\nprint(dog1.name)  # Buddy\nprint(dog1.bark())  # Buddy says Woof!\nprint(dog2.description())  # Max is 5 years old\nprint(Dog.species)  # Canis familiaris',
      },
      {
        title: "Instance Methods and self",
        content:
          "Instance methods are functions defined inside a class that operate on instances. The first parameter is always self (by convention), which Python automatically passes when calling the method on an instance.\\n\\nself gives access to the instance's attributes and other methods using self.attribute_name or self.method_name().\\n\\nMethods can take additional parameters beyond self. They can return values, modify attributes, or perform computations.\\n\\nThe __init__ method is special — it's called automatically when an object is created. You can also define other \"dunder\" (double underscore) methods for customizing behavior.",
        codeExample:
          'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.transactions = []\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n            self.transactions.append(f"Deposit: ${amount}")\n            return f"Deposited ${amount}. New balance: ${self.balance}"\n        return "Invalid deposit amount"\n    \n    def withdraw(self, amount):\n        if 0 < amount <= self.balance:\n            self.balance -= amount\n            self.transactions.append(f"Withdrawal: ${amount}")\n            return f"Withdrew ${amount}. New balance: ${self.balance}"\n        return "Insufficient funds or invalid amount"\n    \n    def get_statement(self):\n        statement = f"Account statement for {self.owner}\\n"\n        for t in self.transactions:\n            statement += f"  - {t}\\n"\n        statement += f"Current balance: ${self.balance}"\n        return statement\n\n# Usage\naccount = BankAccount("Alice", 100)\nprint(account.deposit(50))\nprint(account.withdraw(30))\nprint(account.get_statement())',
      },
      {
        title: "Class Attributes vs Instance Attributes",
        content:
          "Class attributes are shared by all instances. They are defined directly in the class body (outside any method). Instance attributes are unique to each instance and typically set in __init__ with self.\\n\\nWhen you access an attribute on an instance, Python first checks instance attributes, then class attributes. You can override a class attribute on an instance by assigning it.\\n\\nUse class attributes for values that should be constant across all instances (like species for animals) or for tracking class-level data (like instance count).\\n\\nClass methods (@classmethod) and static methods (@staticmethod) are methods that don't operate on instances. Class methods receive cls (the class), static methods receive nothing special.",
        codeExample:
          'class Employee:\n    # Class attributes\n    company_name = "TechCorp"\n    employee_count = 0\n    \n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n        Employee.employee_count += 1\n    \n    def display_info(self):\n        return f"{self.name} works at {self.company_name}, salary: ${self.salary}"\n    \n    @classmethod\n    def from_string(cls, emp_string):\n        name, salary = emp_string.split(",")\n        return cls(name.strip(), int(salary.strip()))\n    \n    @staticmethod\n    def validate_salary(salary):\n        return salary > 0 and salary < 1000000\n\n# Create instances\ne1 = Employee("Alice", 75000)\ne2 = Employee("Bob", 65000)\n\nprint(e1.display_info())\nprint(f"Total employees: {Employee.employee_count}")\n\n# Class method as alternative constructor\ne3 = Employee.from_string("Charlie, 80000")\nprint(e3.display_info())\n\n# Static method\nprint(f"Is 50000 valid? {Employee.validate_salary(50000)}")\nprint(f"Is -100 valid? {Employee.validate_salary(-100)}")',
      },
    ],
    examples: [
      {
        title: "Simple Student Class",
        description: "Create a Student class with attributes and methods.",
        code: 'class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n        self.subjects = []\n    \n    def add_subject(self, subject):\n        self.subjects.append(subject)\n        return f"Added {subject}"\n    \n    def get_info(self):\n        subjects = ", ".join(self.subjects) if self.subjects else "None"\n        return f"{self.name} (Grade {self.grade}): {subjects}"\n\ns1 = Student("Alice", "A")\ns1.add_subject("Math")\ns1.add_subject("Science")\nprint(s1.get_info())\n\ns2 = Student("Bob", "B")\ns2.add_subject("History")\nprint(s2.get_info())',
        output: "Alice (Grade A): Math, Science\nBob (Grade B): History",
      },
      {
        title: "Bank Account with Transactions",
        description: "Full bank account class with transaction history.",
        code: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.transactions = []\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n            self.transactions.append(f"+${amount}")\n            return f"Balance: ${self.balance}"\n        return "Amount must be positive"\n    \n    def withdraw(self, amount):\n        if 0 < amount <= self.balance:\n            self.balance -= amount\n            self.transactions.append(f"-${amount}")\n            return f"Balance: ${self.balance}"\n        return "Insufficient funds"\n    \n    def history(self):\n        return f"History for {self.owner}: {" ".join(self.transactions)}"\n\nacc = BankAccount("Alice", 1000)\nprint(acc.deposit(500))\nprint(acc.withdraw(200))\nprint(acc.history())',
        output:
          "Balance: $1500\nBalance: $1300\nHistory for Alice: +$500 -$200",
      },
      {
        title: "Class Method and Static Method",
        description: "Use class methods for alternative constructors.",
        code: 'class Circle:\n    pi = 3.14159\n    \n    def __init__(self, radius):\n        self.radius = radius\n    \n    def area(self):\n        return Circle.pi * self.radius ** 2\n    \n    def circumference(self):\n        return 2 * Circle.pi * self.radius\n    \n    @classmethod\n    def from_diameter(cls, diameter):\n        return cls(diameter / 2)\n    \n    @staticmethod\n    def is_valid_radius(r):\n        return r > 0\n\nc1 = Circle(5)\nprint(f"Area: {c1.area():.2f}")\nprint(f"Circumference: {c1.circumference():.2f}")\n\nc2 = Circle.from_diameter(20)\nprint(f"Radius from diameter: {c2.radius}")\n\nprint(f"Is radius 5 valid? {Circle.is_valid_radius(5)}")',
        output:
          "Area: 78.54\nCircumference: 31.42\nRadius from diameter: 10.0\nIs radius 5 valid? True",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a Book class with title, author, year, and is_borrowed attributes. Add methods to borrow and return the book, and display its info.",
        starterCode:
          'class Book:\n    def __init__(self, title, author, year):\n        # Initialize attributes\n        pass\n    \n    def borrow(self):\n        # Mark as borrowed if available\n        pass\n    \n    def return_book(self):\n        # Mark as returned\n        pass\n    \n    def get_info(self):\n        # Return formatted book info\n        pass\n\n# Test\nbook = Book("1984", "George Orwell", 1949)\nprint(book.get_info())\nprint(book.borrow())\nprint(book.borrow())  # Try borrowing again\nprint(book.return_book())',
        expectedOutput:
          '"1984" by George Orwell (1949) - Available\nYou borrowed "1984"\n"1984" is already borrowed\nYou returned "1984"',
        hints: [
          "Use a boolean self.is_borrowed flag",
          "Check flag before allowing borrow",
          "Update flag in borrow and return_book",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a Student class that stores grades for multiple subjects. Add methods to add a grade, calculate GPA, and display a report card.",
        starterCode:
          'class Student:\n    def __init__(self, name):\n        # Initialize name and grades dictionary\n        pass\n    \n    def add_grade(self, subject, grade):\n        # Add or update a grade\n        pass\n    \n    def get_gpa(self):\n        # Calculate average grade\n        pass\n    \n    def report_card(self):\n        # Print all subjects and grades\n        pass\n\ns = Student("Alice")\ns.add_grade("Math", 95)\ns.add_grade("Science", 88)\ns.add_grade("English", 92)\nprint(f"GPA: {s.get_gpa():.1f}")\nprint(s.report_card())',
        expectedOutput:
          "GPA: 91.7\nReport Card for Alice:\n  Math: 95\n  Science: 88\n  English: 92",
        hints: [
          "Store grades as a dictionary {subject: grade}",
          "GPA = sum of values / count",
          "Loop through items() for report",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a Library class that manages a collection of Book objects. Include methods to add book, remove book, search by title/author, and list all books.",
        starterCode:
          'class Library:\n    def __init__(self, name):\n        self.name = name\n        self.books = []\n    \n    def add_book(self, book):\n        # Add a book to collection\n        pass\n    \n    def remove_book(self, title):\n        # Remove by title\n        pass\n    \n    def search_by_title(self, keyword):\n        # Find books matching keyword in title\n        pass\n    \n    def list_all(self):\n        # List all books with details\n        pass\n\n# Also define Book class here\n\n# Test\nlib = Library("City Library")\nlib.add_book(Book("1984", "George Orwell", 1949))\nlib.add_book(Book("To Kill a Mockingbird", "Harper Lee", 1960))\nlib.add_book(Book("The Great Gatsby", "F. Scott Fitzgerald", 1925))\nprint(lib.list_all())\nprint(lib.search_by_title("1984"))',
        expectedOutput:
          'City Library has 3 books:\n- "1984" by George Orwell (1949)\n- "To Kill a Mockingbird" by Harper Lee (1960)\n- "The Great Gatsby" by F. Scott Fitzgerald (1925)\n\nFound 1 book(s):\n- "1984" by George Orwell (1949)',
        hints: [
          "Use a list to store Book objects",
          "List comprehension for search",
          "Loop for list_all output",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does self refer to in an instance method?",
        options: [
          "The class",
          "The current instance",
          "The parent class",
          "The module",
        ],
        answer: "The current instance",
        explanation:
          "self refers to the specific instance (object) on which the method was called.",
      },
      {
        type: "fill-blank",
        question: "The method that is called when an object is created is ____",
        answer: "__init__",
        explanation:
          "__init__ (the constructor) is automatically called when a new instance of a class is created.",
      },
      {
        type: "mcq",
        question:
          "What is the difference between a class attribute and an instance attribute?",
        options: [
          "No difference",
          "Class attributes are shared, instance attributes are per-object",
          "Instance attributes are shared",
          "Class attributes cannot be changed",
        ],
        answer:
          "Class attributes are shared, instance attributes are per-object",
        explanation:
          "Class attributes are shared by all instances. Instance attributes are unique to each instance.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "class A:\n    def __init__(self, x):\n        self.x = x\n\na = A(10)\nprint(a.x)",
        options: ["10", "x", "Error", "None"],
        answer: "10",
        explanation:
          "The __init__ method sets self.x = x. When a = A(10), self.x becomes 10. a.x accesses this attribute.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n    \n    def bark():\n        return "Woof!"\n\nd = Dog("Buddy")\nprint(d.bark())',
        options: [
          "Instance methods must have self as first parameter",
          "bark should be __bark__",
          "Dog class missing attribute",
          "Nothing wrong",
        ],
        answer: "Instance methods must have self as first parameter",
        explanation:
          "Instance methods must accept self as the first parameter. The call d.bark() passes the instance automatically, but bark() doesn't accept it.",
      },
      {
        type: "fill-blank",
        question:
          "A decorator used to define a method that takes the class as first argument is @____",
        answer: "classmethod",
        explanation:
          "@classmethod defines a method that receives the class (cls) as the first argument, not the instance.",
      },
      {
        type: "mcq",
        question: "What does @staticmethod do?",
        options: [
          "Makes a method static (no self or cls)",
          "Creates a class-level variable",
          "Prevents method overriding",
          "Makes method private",
        ],
        answer: "Makes a method static (no self or cls)",
        explanation:
          "@staticmethod defines a method that doesn't receive self (instance) or cls (class). It behaves like a regular function but lives in the class namespace.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "class C:\n    count = 0\n    def __init__(self):\n        C.count += 1\n\na = C()\nb = C()\nc = C()\nprint(C.count)",
        options: ["0", "1", "2", "3"],
        answer: "3",
        explanation:
          "Each time a new instance is created, the class attribute count is incremented. Three instances = count of 3.",
      },
    ],
    funTask: {
      title: "Virtual Pet",
      description:
        "Create a virtual pet using OOP. The pet has attributes like name, hunger, happiness, energy, and age. The user can feed, play, sleep, and check on the pet. The pet's state changes over time and the user must balance its needs.",
      instructions: [
        "Create a Pet class with attributes: name, hunger, happiness, energy, age (all start at reasonable defaults)",
        "Methods: feed() reduces hunger, play() increases happiness but decreases energy, sleep() increases energy, status() shows all levels",
        "Hunger increases over time (simulate by allowing user to call tick())",
        "If hunger gets too high or happiness too low, the pet should warn the user",
        "Track age and level up after certain number of actions",
        "Add a unique personality: e.g., some pets prefer different activities",
      ],
      starterCode:
        '# Virtual Pet\nimport random\n\nclass Pet:\n    def __init__(self, name):\n        self.name = name\n        self.hunger = 50\n        self.happiness = 50\n        self.energy = 50\n        self.age = 0\n        self.actions = 0\n    \n    def feed(self):\n        # Reduce hunger (but not below 0)\n        self.hunger = max(0, self.hunger - 30)\n        self.actions += 1\n        return f"{self.name} eats happily! Hunger is now {self.hunger}"\n    \n    def play(self):\n        # Play with the pet\n        pass\n    \n    def sleep(self):\n        # Let the pet rest\n        pass\n    \n    def tick(self):\n        # Simulate time passing\n        self.hunger += 10\n        self.happiness -= 5\n        self.energy -= 5\n        if self.actions >= 5:\n            self.age += 1\n            self.actions = 0\n    \n    def status(self):\n        # Show all stats with visual bars\n        pass\n\n# Main game loop\ndef game_loop():\n    name = input("Name your pet: ")\n    pet = Pet(name)\n    # Interactive loop with menu\n\nif __name__ == "__main__":\n    game_loop()',
      expectedBehavior:
        "The virtual pet responds to user commands, its stats change dynamically, and the user must keep balance to keep the pet happy and healthy.",
      hint: "Use visual bars (like ██████) for stats. Add thresholds for warnings (hunger > 80 or happiness < 20). Random events can make it more interesting.",
    },
    xpReward: 160,
    isBossCheckpoint: true,
  },
  {
    id: "oop-ii",
    index: 15,
    title: "OOP II",
    theory: [
      {
        title: "Inheritance",
        content:
          "Inheritance lets a class (child/subclass) inherit attributes and methods from another class (parent/base class). This promotes code reuse and establishes a natural hierarchy.\\n\\nSyntax: class ChildClass(ParentClass):. The child can override or extend parent methods. Use super() to call the parent's methods.\\n\\nPython supports multiple inheritance (child can inherit from multiple parents). The Method Resolution Order (MRO) determines which method is called when there are conflicts. Use ClassName.__mro__ to check.\\n\\nisinstance(obj, Class) checks if an object is an instance (or subclass instance). issubclass(Child, Parent) checks class hierarchy.",
        codeExample:
          '# Base class\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        return f"{self.name} makes a sound"\n    \n    def move(self):\n        return f"{self.name} moves"\n\n# Inheritance\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)  # Call parent constructor\n        self.breed = breed\n    \n    def speak(self):  # Override parent method\n        return f"{self.name} says Woof!"\n    \n    def wag_tail(self):  # Extended functionality\n        return f"{self.name} wags its tail"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name} says Meow!"\n\n# Usage\ndog = Dog("Buddy", "Golden Retriever")\ncat = Cat("Whiskers")\n\nprint(dog.speak())        # Buddy says Woof!\nprint(dog.wag_tail())     # Buddy wags its tail\nprint(cat.speak())        # Whiskers says Meow!\nprint(dog.move())         # Buddy moves (inherited)',
      },
      {
        title: "Polymorphism & Encapsulation",
        content:
          'Polymorphism means "many forms" — different classes can define methods with the same name but different implementations. The caller doesn\'t need to know the specific type; it just calls the method and the correct version runs.\\n\\nEncapsulation bundles data and methods within a class and controls access. Python uses naming conventions: _single_leading_underscore for "protected" (internal use, but accessible), __double_leading_underscore for "private" (name mangling to _ClassName__attr).\\n\\nProperties (@property decorator) control attribute access with getter/setter logic while maintaining simple attribute syntax. This is the Pythonic way of encapsulation.',
        codeExample:
          '# Polymorphism\ndef make_it_speak(animal):\n    print(animal.speak())\n\nanimals = [Dog("Max", "Lab"), Cat("Luna"), Animal("Generic")]\nfor a in animals:\n    make_it_speak(a)\n\n# Encapsulation\nclass BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.__balance = balance  # Private attribute\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n    \n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:\n            self.__balance -= amount\n            return amount\n        return None\n    \n    @property\n    def balance(self):\n        return self.__balance\n    \n    @balance.setter\n    def balance(self, value):\n        if value >= 0:\n            self.__balance = value\n        else:\n            raise ValueError("Balance cannot be negative")\n\nacc = BankAccount("Alice", 1000)\nprint(acc.balance)  # Uses property getter\nacc.balance = 1500  # Uses property setter\nprint(acc.balance)',
      },
      {
        title: "Dunder Methods & super()",
        content:
          "Dunder (double underscore) methods customize object behavior: __str__ (string representation for users), __repr__ (for developers/debugging), __len__, __getitem__, __iter__, __add__, __eq__, etc.\\n\\n__str__ is called by print() and str(). __repr__ is called by repr() and in the REPL. If __str__ is not defined, Python falls back to __repr__.\\n\\nsuper() returns a proxy object that delegates method calls to a parent or sibling class. It's used to call parent methods, especially __init__, to avoid duplicating code.\\n\\nIn multiple inheritance, super() follows the MRO, ensuring each parent class is called cooperatively.",
        codeExample:
          'class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    \n    def __str__(self):\n        return f"Vector({self.x}, {self.y})"\n    \n    def __repr__(self):\n        return f"Vector({self.x!r}, {self.y!r})"\n    \n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    \n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n    \n    def __len__(self):\n        return int((self.x**2 + self.y**2) ** 0.5)\n    \n    def __getitem__(self, index):\n        if index == 0: return self.x\n        if index == 1: return self.y\n        raise IndexError("Vector index out of range")\n\nv1 = Vector(3, 4)\nv2 = Vector(1, 2)\nprint(v1)              # Vector(3, 4) - __str__\nprint(v1 + v2)         # Vector(4, 6) - __add__\nprint(v1 == Vector(3, 4))  # True - __eq__\nprint(len(v1))         # 5 - __len__\nprint(v1[0])           # 3 - __getitem__',
      },
    ],
    examples: [
      {
        title: "Vehicle Hierarchy",
        description: "Build a class hierarchy for vehicles using inheritance.",
        code: 'class Vehicle:\n    def __init__(self, brand, year):\n        self.brand = brand\n        self.year = year\n    \n    def info(self):\n        return f"{self.brand} ({self.year})"\n    \n    def start(self):\n        return "Engine started"\n\nclass Car(Vehicle):\n    def __init__(self, brand, year, doors):\n        super().__init__(brand, year)\n        self.doors = doors\n    \n    def info(self):\n        return f"Car: {super().info()}, {self.doors} doors"\n\nclass Motorcycle(Vehicle):\n    def __init__(self, brand, year, type):\n        super().__init__(brand, year)\n        self.type = type  # sport, cruiser, etc.\n    \n    def info(self):\n        return f"Motorcycle: {super().info()}, {self.type}"\n    \n    def wheelie(self):\n        return "Doing a wheelie!"\n\nvehicles = [\n    Car("Toyota", 2020, 4),\n    Motorcycle("Harley", 2019, "cruiser"),\n    Vehicle("Generic", 2023)\n]\n\nfor v in vehicles:\n    print(v.info())\n    print(f"  {v.start()}")',
        output:
          "Car: Toyota (2020), 4 doors\n  Engine started\nMotorcycle: Harley (2019), cruiser\n  Engine started\nVehicle: Generic (2023)\n  Engine started",
      },
      {
        title: "Using @property for Validation",
        description:
          "Encapsulate temperature conversion with property validation.",
        code: 'class Temperature:\n    def __init__(self, celsius=0):\n        self._celsius = celsius\n    \n    @property\n    def celsius(self):\n        return self._celsius\n    \n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError("Below absolute zero!")\n        self._celsius = value\n    \n    @property\n    def fahrenheit(self):\n        return self._celsius * 9/5 + 32\n    \n    @fahrenheit.setter\n    def fahrenheit(self, value):\n        self.celsius = (value - 32) * 5/9\n    \n    def __str__(self):\n        return f"{self.celsius:.1f}C / {self.fahrenheit:.1f}F"\n\nt = Temperature(100)\nprint(t)  # 100.0C / 212.0F\n\nt.celsius = 0\nprint(t)  # 0.0C / 32.0F\n\nt.fahrenheit = 98.6  # Body temperature\nprint(f"Body temp: {t.celsius:.1f}C")\n\ntry:\n    t.celsius = -300\nexcept ValueError as e:\n    print(f"Error: {e}")',
        output:
          "100.0C / 212.0F\n0.0C / 32.0F\nBody temp: 37.0C\nError: Below absolute zero!",
      },
      {
        title: "Custom Collection with Dunder Methods",
        description:
          "Create a custom class that behaves like a list using __getitem__, __len__, __iter__.",
        code: 'class Playlist:\n    def __init__(self, name):\n        self.name = name\n        self.songs = []\n    \n    def add(self, song):\n        self.songs.append(song)\n    \n    def remove(self, song):\n        if song in self.songs:\n            self.songs.remove(song)\n    \n    def __len__(self):\n        return len(self.songs)\n    \n    def __getitem__(self, index):\n        if isinstance(index, slice):\n            return Playlist(f"{self.name} (slice)", self.songs[index])\n        return self.songs[index]\n    \n    def __iter__(self):\n        return iter(self.songs)\n    \n    def __str__(self):\n        songs_list = "\\n  ".join(self.songs) if self.songs else "(empty)"\n        return f"Playlist \'{self.name}\':\\n  {songs_list}"\n\np = Playlist("Rock Classics")\np.add("Bohemian Rhapsody")\np.add("Stairway to Heaven")\np.add("Sweet Child O\' Mine")\n\nprint(p)\nprint(f"Length: {len(p)}")\nprint(f"First song: {p[0]}")\nprint("All songs:")\nfor song in p:\n    print(f"  - {song}")',
        output:
          "Playlist 'Rock Classics':\n  Bohemian Rhapsody\n  Stairway to Heaven\n  Sweet Child O' Mine\nLength: 3\nFirst song: Bohemian Rhapsody\nAll songs:\n  - Bohemian Rhapsody\n  - Stairway to Heaven\n  - Sweet Child O' Mine",
      },
    ],
    challenges: [
      {
        prompt:
          "Create an Employee hierarchy: Employee(base) with name and salary, then Manager and Developer subclasses. Manager has a team list. All must have a work() method that returns different strings.",
        starterCode:
          'class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n    \n    def work(self):\n        return f"{self.name} is working"\n    \n    def __str__(self):\n        return f"{self.name}: ${self.salary}"\n\nclass Developer(Employee):\n    def __init__(self, name, salary, language):\n        # Your code here\n        pass\n    \n    def work(self):\n        # Override work\n        pass\n\nclass Manager(Employee):\n    def __init__(self, name, salary):\n        super().__init__(name, salary)\n        self.team = []\n    \n    def add_member(self, employee):\n        # Add to team\n        pass\n    \n    def work(self):\n        # Override work\n        pass\n\n# Test\ndev = Developer("Alice", 90000, "Python")\nmgr = Manager("Bob", 100000)\nmgr.add_member(dev)\nprint(dev.work())\nprint(mgr.work())',
        expectedOutput:
          "Alice is writing Python code\nBob is managing a team of 1 members",
        hints: [
          "Call super().__init__() in Developer.__init__",
          "Manager.work() can reference self.team",
          "Use len() to count team members",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a Rectangle class with @property for width, height, area, and perimeter. Validate that width and height are positive. Also add a Square subclass.",
        starterCode:
          'class Rectangle:\n    def __init__(self, width, height):\n        self._width = width\n        self._height = height\n    \n    @property\n    def width(self):\n        return self._width\n    \n    @width.setter\n    def width(self, value):\n        # Validate positive\n        pass\n    \n    @property\n    def area(self):\n        # Calculate area\n        pass\n    \n    @property\n    def perimeter(self):\n        # Calculate perimeter\n        pass\n    \n    def __str__(self):\n        return f"Rectangle {self.width}x{self.height}"\n\nclass Square(Rectangle):\n    def __init__(self, side):\n        # Call parent with side for both\n        pass\n\nr = Rectangle(5, 3)\nprint(f"Area: {r.area}, Perimeter: {r.perimeter}")\n\ns = Square(4)\nprint(f"Square area: {s.area}")\ntry:\n    s.width = -5\nexcept ValueError as e:\n    print(f"Error: {e}")',
        expectedOutput:
          "Area: 15, Perimeter: 16\nSquare area: 16\nError: Width must be positive",
        hints: [
          "Use @property for computed attributes like area",
          "Validate in the setter with if/raise",
          "Square.__init__ calls super().__init__(side, side)",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a custom class called Counter that implements __iter__ and __next__ to count from start to end. Also implement __len__ and __getitem__.",
        starterCode:
          'class Counter:\n    def __init__(self, start, end):\n        self.start = start\n        self.end = end\n    \n    def __iter__(self):\n        # Return self as iterator\n        pass\n    \n    def __next__(self):\n        # Return next value or raise StopIteration\n        pass\n    \n    def __len__(self):\n        # Number of elements\n        pass\n    \n    def __getitem__(self, index):\n        # Support indexing\n        pass\n\nc = Counter(5, 10)\nprint("Iterating:")\nfor num in c:\n    print(num, end=" ")\nprint()\nprint(f"Length: {len(c)}")\nprint(f"c[2]: {c[2]}")',
        expectedOutput: "Iterating:\n5 6 7 8 9 10\nLength: 6\nc[2]: 7",
        hints: [
          "Track current value for iteration",
          "StopIteration when current > end",
          "len = end - start + 1",
          "__getitem__ converts index to value",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What keyword is used to call a parent class method in Python?",
        options: ["parent", "super", "base", "extends"],
        answer: "super",
        explanation:
          "super() returns a proxy object that delegates method calls to a parent or sibling class following the MRO.",
      },
      {
        type: "fill-blank",
        question:
          "The naming convention for private attributes in Python is ____ prefix",
        answer: "__",
        explanation:
          "Double underscore prefix (__attr) triggers name mangling to _ClassName__attr, making it harder to access from outside.",
      },
      {
        type: "mcq",
        question: "What does __str__ method do?",
        options: [
          "Creates a string attribute",
          "Returns a readable string representation",
          "Converts to str type",
          "Defines string concatenation",
        ],
        answer: "Returns a readable string representation",
        explanation:
          "__str__ defines what print() and str() return — a human-readable string representation of the object.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'class A:\n    def speak(self):\n        return "A"\n\nclass B(A):\n    def speak(self):\n        return "B" + super().speak()\n\nb = B()\nprint(b.speak())',
        options: ["B", "BA", "A", "Error"],
        answer: "BA",
        explanation:
          'b.speak() returns "B" + super().speak() which calls A.speak() returning "A". Result: "BA".',
      },
      {
        type: "spot-bug",
        question: "What is wrong with this encapsulation?",
        code: "class Secret:\n    def __init__(self):\n        self.__secret = 42\n\ns = Secret()\nprint(s.__secret)",
        options: [
          "Name mangling prevents direct access",
          "__secret is not defined",
          "Cannot print private attributes",
          "Nothing wrong",
        ],
        answer: "Name mangling prevents direct access",
        explanation:
          "The double underscore prefix triggers name mangling. The attribute is stored as _Secret__secret, so s.__secret raises AttributeError.",
      },
      {
        type: "fill-blank",
        question: "The operator overloading method for + is ______",
        answer: "__add__",
        explanation:
          "__add__ defines the behavior of the + operator for custom objects. For example, obj1 + obj2 calls obj1.__add__(obj2).",
      },
      {
        type: "mcq",
        question: "What is the Method Resolution Order (MRO)?",
        options: [
          "Order of methods in a class",
          "Order Python searches for methods in inheritance hierarchy",
          "Order of arguments in super()",
          "Execution order of multiple methods",
        ],
        answer: "Order Python searches for methods in inheritance hierarchy",
        explanation:
          "MRO determines the order in which Python searches for methods in a class hierarchy, especially important for multiple inheritance.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "class X: pass\nclass Y: pass\nclass Z(X, Y): pass\n\nprint(Z.__mro__[0].__name__)",
        options: ["X", "Y", "Z", "object"],
        answer: "Z",
        explanation:
          "__mro__ is a tuple of classes in MRO order. Index 0 is always the class itself (Z).",
      },
    ],
    funTask: {
      title: "Shape Hierarchy & Drawing System",
      description:
        "Build a shape hierarchy with polymorphism. Base class Shape with abstract-like methods area() and perimeter(). Subclasses: Circle, Rectangle, Triangle. Then create a Drawing class that manages a collection of shapes and can calculate total area, find shapes by type, and sort by area.",
      instructions: [
        "Create abstract-like Shape base class with area() and perimeter() raising NotImplementedError",
        "Implement Circle (radius), Rectangle (width, height), Triangle (three sides, using Heron's formula)",
        "Each shape has a __str__ method returning its name and measurements",
        "Drawing class manages a list of shapes",
        "Methods: add_shape, total_area, total_perimeter, find_by_type, sort_by_area",
        "Use polymorphism to iterate over all shapes and call area()/perimeter()",
      ],
      starterCode:
        '# Shape Hierarchy\nimport math\n\nclass Shape:\n    def area(self):\n        raise NotImplementedError("Subclass must implement area")\n    \n    def perimeter(self):\n        raise NotImplementedError("Subclass must implement perimeter")\n    \n    def __str__(self):\n        return f"{self.__class__.__name__}"\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        self.radius = radius\n    \n    def area(self):\n        return math.pi * self.radius ** 2\n    \n    def perimeter(self):\n        return 2 * math.pi * self.radius\n    \n    def __str__(self):\n        return f"Circle(r={self.radius})"\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    \n    def area(self):\n        return self.width * self.height\n    \n    def perimeter(self):\n        return 2 * (self.width + self.height)\n    \n    def __str__(self):\n        return f"Rectangle({self.width}x{self.height})"\n\nclass Triangle(Shape):\n    def __init__(self, a, b, c):\n        # Heron\'s formula\n        pass\n    \n    def area(self):\n        # Heron\'s formula\n        pass\n    \n    def perimeter(self):\n        pass\n\nclass Drawing:\n    def __init__(self):\n        self.shapes = []\n    \n    def add_shape(self, shape):\n        self.shapes.append(shape)\n    \n    def total_area(self):\n        return sum(s.area() for s in self.shapes)\n    \n    def find_by_type(self, shape_type):\n        # Filter shapes by class\n        pass\n    \n    def sort_by_area(self):\n        # Return shapes sorted by area\n        pass\n\n# Test\nd = Drawing()\nd.add_shape(Circle(5))\nd.add_shape(Rectangle(4, 6))\nd.add_shape(Triangle(3, 4, 5))\nprint(f"Total area: {d.total_area():.2f}")\nfor shape in d.sort_by_area():\n    print(f"  {shape}: area={shape.area():.2f}")',
      expectedBehavior:
        "The shape hierarchy calculates area and perimeter correctly for each shape type. The Drawing class manages shapes polymorphically, computing totals and sorting.",
      hint: "Heron's formula: s = (a+b+c)/2, area = sqrt(s(s-a)(s-b)(s-c)). Validate triangle inequality in Triangle.__init__.",
    },
    xpReward: 160,
  },
  {
    id: "iterators-generators",
    index: 16,
    title: "Iterators & Generators",
    theory: [
      {
        title: "Iterables vs Iterators",
        content:
          "An iterable is any object that can be looped over (has __iter__() method). An iterator is an object that produces values one at a time (has __iter__() and __next__() methods).\\n\\nLists, tuples, strings, dicts, sets are iterables. When you call iter() on them, you get an iterator. Calling next() on an iterator produces the next element until StopIteration is raised.\\n\\nThe for loop works by: (1) calling iter() on the iterable, (2) repeatedly calling next() on the iterator, (3) catching StopIteration to end.\\n\\nCustom iterators give you control over iteration behavior. You can create iterators that generate sequences on the fly, even infinite ones.",
        codeExample:
          '# Iterator protocol\nnums = [1, 2, 3]\nit = iter(nums)\nprint(next(it))  # 1\nprint(next(it))  # 2\nprint(next(it))  # 3\n# print(next(it))  # StopIteration\n\n# Custom iterator\nclass CountUp:\n    def __init__(self, limit):\n        self.limit = limit\n        self.current = 0\n    \n    def __iter__(self):\n        return self\n    \n    def __next__(self):\n        if self.current >= self.limit:\n            raise StopIteration\n        self.current += 1\n        return self.current\n\ncounter = CountUp(5)\nfor num in counter:\n    print(num, end=" ")  # 1 2 3 4 5\nprint()\n\n# Infinite iterator\nclass FibonacciIterator:\n    def __init__(self):\n        self.a, self.b = 0, 1\n    \n    def __iter__(self):\n        return self\n    \n    def __next__(self):\n        self.a, self.b = self.b, self.a + self.b\n        return self.a\n\nfib = FibonacciIterator()\nfor _ in range(10):\n    print(next(fib), end=" ")  # 1 1 2 3 5 8 13 21 34 55',
      },
      {
        title: "Generators (yield)",
        content:
          "Generators are functions that use yield instead of return. They produce a sequence of values lazily — each value is generated on demand. When the generator function reaches yield, it pauses execution, saves its state, and yields the value. When next() is called again, it resumes from where it paused.\\n\\nGenerators are memory-efficient for large sequences because they don't store all values in memory at once. They compute values on the fly.\\n\\nA generator function returns a generator object (which is an iterator). You can also use generator expressions: (x**2 for x in range(10)).\\n\\nGenerators can have multiple yield statements. The function exits when it returns or reaches the end (raising StopIteration).",
        codeExample:
          '# Generator function\ndef countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in countdown(5):\n    print(x, end=" ")  # 5 4 3 2 1\nprint()\n\n# Multiple yields\ndef my_range(start, end):\n    current = start\n    while current < end:\n        yield current\n        current += 1\n\nprint(list(my_range(2, 7)))  # [2, 3, 4, 5, 6]\n\n# Generator expressions\nsquares = (x**2 for x in range(10))\nprint(type(squares))  # <class \'generator\'>\nprint(list(squares))  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n\n# Generator for large data (memory efficient)\ndef read_large_file(file_path):\n    with open(file_path, "r") as f:\n        for line in f:\n            yield line.strip()\n\n# Usage:\n# for line in read_large_file("huge.txt"):\n#     process(line)',
      },
      {
        title: "Generator Pipelines & yield from",
        content:
          "Generators can be chained into pipelines where each stage processes data and yields to the next. This is memory-efficient for data processing.\\n\\nyield from (Python 3.3+) delegates part of a generator's operation to another generator. It's syntactic sugar for 'for item in subgenerator: yield item'.\\n\\nGenerator pipelines are common in ETL (Extract, Transform, Load) processes, log processing, and streaming data.\\n\\nSend values to a generator using .send(value) — the value becomes the result of the yield expression. This creates coroutines.",
        codeExample:
          "# Generator pipeline\ndef numbers(max_n):\n    for i in range(max_n):\n        yield i\n\ndef even(gen):\n    for n in gen:\n        if n % 2 == 0:\n            yield n\n\ndef squared(gen):\n    for n in gen:\n        yield n ** 2\n\n# Pipeline: numbers -> even -> squared\npipeline = squared(even(numbers(10)))\nprint(list(pipeline))  # [0, 4, 16, 36, 64]\n\n# yield from\ndef flatten(nested):\n    for item in nested:\n        if hasattr(item, '__iter__') and not isinstance(item, str):\n            yield from flatten(item)\n        else:\n            yield item\n\nnested = [1, [2, [3, 4], 5], [6, 7], 8]\nprint(list(flatten(nested)))  # [1, 2, 3, 4, 5, 6, 7, 8]\n\n# Generator with .send()\ndef accumulator():\n    total = 0\n    while True:\n        value = yield total\n        if value is None:\n            break\n        total += value\n\nacc = accumulator()\nnext(acc)  # Prime the generator\nprint(acc.send(10))  # 10\nprint(acc.send(20))  # 30\nprint(acc.send(30))  # 60",
      },
    ],
    examples: [
      {
        title: "Custom Range Iterator",
        description: "Create a custom iterator that mimics Python's range.",
        code: "class MyRange:\n    def __init__(self, start, stop=None, step=1):\n        if stop is None:\n            self.start = 0\n            self.stop = start\n        else:\n            self.start = start\n            self.stop = stop\n        self.step = step\n        self.current = self.start\n    \n    def __iter__(self):\n        return self\n    \n    def __next__(self):\n        if (self.step > 0 and self.current >= self.stop) or \\\n           (self.step < 0 and self.current <= self.stop):\n            raise StopIteration\n        result = self.current\n        self.current += self.step\n        return result\n\nprint(list(MyRange(5)))\nprint(list(MyRange(2, 8)))\nprint(list(MyRange(1, 10, 2)))\nprint(list(MyRange(10, 0, -2)))",
        output:
          "[0, 1, 2, 3, 4]\n[2, 3, 4, 5, 6, 7]\n[1, 3, 5, 7, 9]\n[10, 8, 6, 4, 2]",
      },
      {
        title: "Fibonacci Generator",
        description: "Generate Fibonacci numbers using a generator.",
        code: 'def fibonacci(limit=None):\n    a, b = 0, 1\n    while limit is None or a < limit:\n        yield a\n        a, b = b, a + b\n\n# First 10 Fibonacci numbers\nfib = fibonacci()\nfor _ in range(10):\n    print(next(fib), end=" ")\nprint()\n\n# Fibonacci up to 100\nprint(list(fibonacci(100)))',
        output:
          "0 1 1 2 3 5 8 13 21 34\n[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]",
      },
      {
        title: "Generator Pipeline",
        description: "Chain generators for data processing.",
        code: 'def read_lines():\n    data = ["apple,1.50", "banana,0.75", "cherry,2.00", "date,3.50"]\n    for line in data:\n        yield line\n\ndef parse_csv(lines):\n    for line in lines:\n        parts = line.split(",")\n        yield {"item": parts[0], "price": float(parts[1])}\n\ndef expensive_items(items, threshold=1.00):\n    for item in items:\n        if item["price"] > threshold:\n            yield item\n\n# Pipeline\npipeline = expensive_items(parse_csv(read_lines()), 1.00)\nfor item in pipeline:\n    print(f"{item[\'item\']}: ${item[\'price\']:.2f}")',
        output: "apple: $1.50\ncherry: $2.00\ndate: $3.50",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a generator function prime_generator() that yields prime numbers indefinitely.",
        starterCode:
          'def prime_generator():\n    # Yield prime numbers forever\n    pass\n\n# Test: first 10 primes\nprimes = prime_generator()\nfor _ in range(10):\n    print(next(primes), end=" ")',
        expectedOutput: "2 3 5 7 11 13 17 19 23 29",
        hints: [
          "Start from 2 and check each number",
          "A number is prime if not divisible by any smaller prime",
          "Use a while True loop with yield",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create an iterator class that yields all permutations of a given string/sequence.",
        starterCode:
          'class Permutations:\n    def __init__(self, items):\n        self.items = items\n        # Initialize state for iteration\n        pass\n    \n    def __iter__(self):\n        return self\n    \n    def __next__(self):\n        # Yield next permutation\n        pass\n\n# Test\nfor p in Permutations("abc"):\n    print(p, end=" ")',
        expectedOutput: "abc acb bac bca cab cba",
        hints: [
          "Store the current index permutation",
          "Use recursion or iterative algorithm",
          "Raises StopIteration when all permutations are exhausted",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Write a generator that reads a large file (simulated with a list) in reverse order, line by line.",
        starterCode:
          'def reverse_file(lines):\n    # Yield lines in reverse\n    pass\n\n# Simulated file content\ndata = [\n    "Line 1",\n    "Line 2",\n    "Line 3",\n    "Line 4",\n    "Line 5"\n]\n\nfor line in reverse_file(data):\n    print(line)',
        expectedOutput: "Line 5\nLine 4\nLine 3\nLine 2\nLine 1",
        hints: [
          "Iterate backwards using range(len(lines)-1, -1, -1)",
          "Use yield in a for loop",
          "The generator should be memory efficient",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Create a generator that produces an infinite stream of alternating fibonacci and prime numbers: 0, 2, 1, 3, 1, 5, 2, 7, 3, 11, ...",
        starterCode:
          'def fibonacci_gen():\n    # Yield fibonacci numbers\n    pass\n\ndef prime_gen():\n    # Yield prime numbers\n    pass\n\ndef alternate(fib_gen, prime_gen):\n    # Alternate between generators\n    pass\n\n# Test: first 10 alternating numbers\nalt = alternate(fibonacci_gen())\nfor _ in range(10):\n    print(next(alt), end=" ")',
        expectedOutput: "0 2 1 3 1 5 2 7 3 11",
        hints: [
          "Create separate fibonacci and prime generators",
          "Use a while True loop in alternate",
          "Yield from one, then the other, repeat",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does the yield keyword do in a generator?",
        options: [
          "Returns a value and exits",
          "Pauses execution and returns a value",
          "Creates a new iterator",
          "Terminates the generator",
        ],
        answer: "Pauses execution and returns a value",
        explanation:
          "yield pauses the function, saving its state, and returns a value. The function resumes from the same point on the next next() call.",
      },
      {
        type: "fill-blank",
        question:
          "The exception raised by next() when there are no more items is ____",
        answer: "StopIteration",
        explanation:
          "StopIteration signals that the iterator has been exhausted. The for loop catches this internally to end iteration.",
      },
      {
        type: "mcq",
        question: "What is the main advantage of generators over lists?",
        options: [
          "Faster execution",
          "Memory efficiency (lazy evaluation)",
          "More features",
          "Easier to debug",
        ],
        answer: "Memory efficiency (lazy evaluation)",
        explanation:
          "Generators compute values on demand, not storing the entire sequence in memory. This is crucial for large or infinite sequences.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def gen():\n    yield 1\n    yield 2\n    yield 3\n\ng = gen()\nprint(next(g))\nprint(next(g))\nprint(next(g))",
        options: ["1 2 3 on separate lines", "[1, 2, 3]", "1\\n2\\n3", "Error"],
        answer: "1\\n2\\n3",
        explanation:
          "Generator yields values one by one. Each next() advances to the next yield and returns that value.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "def my_gen():\n    for i in range(5):\n        return i\n\nprint(list(my_gen()))",
        options: [
          "return should be yield",
          "range(5) is wrong",
          "list() doesn't work on generators",
          "Nothing wrong",
        ],
        answer: "return should be yield",
        explanation:
          "Using return in what should be a generator makes it a regular function. Using yield makes it a generator that produces multiple values.",
      },
      {
        type: "fill-blank",
        question:
          "The expression syntax for creating a generator on the fly is (expr ____ var ____ iterable)",
        answer: "for in",
        explanation:
          "Generator expressions use the syntax (expression for variable in iterable), similar to list comprehensions but with parentheses.",
      },
      {
        type: "mcq",
        question: "What does yield from do?",
        options: [
          "Yields from a file",
          "Delegates to another generator",
          "Creates multiple yields",
          "Stops the generator",
        ],
        answer: "Delegates to another generator",
        explanation:
          "yield from delegates part of a generator's operation to another generator or iterable, yielding all values from it.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: 'def gen():\n    val = yield "start"\n    yield val\n\ng = gen()\nprint(next(g))\nprint(g.send(42))',
        options: ["start\\n42", '"start"\\n42', "42\\nstart", "Error"],
        answer: "start\\n42",
        explanation:
          "First next(g) gets to first yield, returning 'start'. g.send(42) sends 42 into the generator, which becomes the value of the yield expression, then the next yield returns 42.",
      },
    ],
    funTask: {
      title: "Streaming Data Processor",
      description:
        "Create a streaming data processing system using generators. Simulate a stream of sensor readings (temperature, humidity, pressure) and build a processing pipeline that filters, transforms, and analyzes the data.",
      instructions: [
        "Create a sensor_data_generator() that yields random sensor readings forever",
        "Each reading is a dict: {'timestamp': ..., 'temperature': ..., 'humidity': ..., 'pressure': ...}",
        "Create a filter_outliers(gen) generator that filters readings outside reasonable ranges",
        "Create a moving_average(gen, window=5) that yields smoothed averages of the last N readings",
        "Create an alert_generator(gen) that yields alerts when thresholds are exceeded",
        "Chain all generators into a processing pipeline",
        "Run for N iterations and collect results",
      ],
      starterCode:
        '# Streaming Data Processor\nimport random\nimport time\nfrom datetime import datetime\n\ndef sensor_data_generator():\n    """Simulate a stream of sensor readings."""\n    while True:\n        yield {\n            "timestamp": datetime.now().isoformat(),\n            "temperature": random.gauss(25, 5),  # Normal dist around 25C\n            "humidity": random.uniform(30, 70),\n            "pressure": random.uniform(990, 1020)\n        }\n\ndef filter_outliers(gen, temp_range=(10, 40), humidity_range=(0, 100), pressure_range=(950, 1050)):\n    # Filter readings that fall within reasonable ranges\n    for reading in gen:\n        # Your code here\n        pass\n\ndef moving_average(gen, window=5):\n    # Calculate moving average for each field\n    pass\n\ndef alert_generator(gen):\n    # Generate alerts when readings exceed thresholds\n    pass\n\n# Build pipeline\npipeline = alert_generator(\n    moving_average(\n        filter_outliers(sensor_data_generator()),\n        window=3\n    )\n)\n\n# Run for 10 iterations\nfor i, result in enumerate(pipeline):\n    if isinstance(result, dict):\n        print(f"Reading {i+1}: {result[\'temperature\']:.1f}C")\n    else:\n        print(f"ALERT: {result}")\n    if i >= 9:\n        break',
      expectedBehavior:
        "The system generates streaming sensor data, filters outliers, computes moving averages, and generates alerts when thresholds are exceeded.",
      hint: "Use generator chaining to build the pipeline. Store a sliding window of values for moving average. Check thresholds before yielding in the alert generator.",
    },
    xpReward: 150,
  },
  {
    id: "decorators-closures",
    index: 17,
    title: "Decorators & Closures",
    theory: [
      {
        title: "Closures",
        content:
          "A closure is a function that remembers variables from its enclosing lexical scope even when the program flow has left that scope. In Python, a nested function that references variables from its enclosing function creates a closure.\\n\\nClosures are created when: (1) a nested function references variables from the enclosing function, and (2) the enclosing function returns the nested function.\\n\\nClosures are used for: data hiding, creating function factories, partial application, and as the foundation for decorators.\\n\\nThe __closure__ attribute of a function stores the captured variables.",
        codeExample:
          "# Basic closure\ndef make_multiplier(factor):\n    def multiplier(number):\n        return number * factor\n    return multiplier\n\ndouble = make_multiplier(2)\ntriple = make_multiplier(3)\n\nprint(double(5))    # 10\nprint(triple(5))    # 15\n\n# Check closure\nprint(double.__closure__)\nprint(double.__closure__[0].cell_contents)  # 2\n\n# Counter closure\ndef make_counter():\n    count = 0\n    def counter():\n        nonlocal count\n        count += 1\n        return count\n    return counter\n\ncounter1 = make_counter()\ncounter2 = make_counter()\nprint(counter1())  # 1\nprint(counter1())  # 2\nprint(counter2())  # 1 (independent)",
      },
      {
        title: "Decorator Basics",
        content:
          "A decorator is a function that takes another function and extends its behavior without explicitly modifying it. Decorators use the @ syntax (@decorator above a function definition).\\n\\nA decorator is essentially syntactic sugar: @decorator is equivalent to func = decorator(func). The decorator function takes a function as argument and returns a new function.\\n\\nCommon uses: logging, timing, access control, caching (memoization), validation, rate limiting.\\n\\nDecorate functions preserve their metadata using functools.wraps, which copies __name__, __doc__, and other attributes from the original function.",
        codeExample:
          'import functools\nimport time\n\n# Simple decorator (no arguments)\ndef my_decorator(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f"Before {func.__name__}")\n        result = func(*args, **kwargs)\n        print(f"After {func.__name__}")\n        return result\n    return wrapper\n\n@my_decorator\ndef say_hello(name):\n    """Greets a person."""\n    return f"Hello, {name}!"\n\nprint(say_hello("Alice"))\nprint(say_hello.__name__)  # say_hello (preserved by @wraps)\nprint(say_hello.__doc__)   # Greets a person.\n\n# Timing decorator\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        elapsed = time.time() - start\n        print(f"{func.__name__} took {elapsed:.4f}s")\n        return result\n    return wrapper\n\n@timer\ndef slow_function():\n    time.sleep(0.5)\n    return "Done"\n\nprint(slow_function())',
      },
      {
        title: "Decorators with Arguments & Stacking",
        content:
          "Decorators can take their own arguments using a three-level nesting: decorator(arguments) returns a decorator that takes the function.\\n\\nMultiple decorators stack: @a @b func is equivalent to a(b(func)). They apply bottom-up: b runs first, then a wraps the result.\\n\\nCommon pattern: decorator factory that accepts arguments like @repeat(n=3).\\n\\nDecorators can be applied to classes as well. A class decorator modifies or extends a class (like adding methods or attributes).",
        codeExample:
          '# Decorator with arguments\ndef repeat(n=2):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            results = []\n            for _ in range(n):\n                results.append(func(*args, **kwargs))\n            return results\n        return wrapper\n    return decorator\n\n@repeat(n=3)\ndef greet(name):\n    return f"Hi {name}"\n\nprint(greet("Alice"))  # ["Hi Alice", "Hi Alice", "Hi Alice"]\n\n# Stacking decorators\n@timer\n@repeat(n=2)\ndef compute(x):\n    time.sleep(0.1)\n    return x ** 2\n\nprint(compute(5))  # timed, repeated\n\n# Class decorator\ndef add_method(cls):\n    def new_method(self):\n        return "I\'m new!"\n    cls.new_method = new_method\n    return cls\n\n@add_method\nclass MyClass:\n    pass\n\nobj = MyClass()\nprint(obj.new_method())  # I\'m new!',
      },
    ],
    examples: [
      {
        title: "Logging Decorator",
        description:
          "Create a decorator that logs function calls and their arguments.",
        code: 'import functools\n\ndef log_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        args_repr = [repr(a) for a in args]\n        kwargs_repr = [f"{k}={v!r}" for k, v in kwargs.items()]\n        signature = ", ".join(args_repr + kwargs_repr)\n        print(f"Calling {func.__name__}({signature})")\n        result = func(*args, **kwargs)\n        print(f"{func.__name__} returned {result!r}")\n        return result\n    return wrapper\n\n@log_calls\ndef add(a, b):\n    return a + b\n\n@log_calls\ndef greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nadd(3, 5)\ngreet("Alice", greeting="Hi")',
        output:
          "Calling add(3, 5)\nadd returned 8\nCalling greet('Alice', greeting='Hi')\ngreet returned 'Hi, Alice!'",
      },
      {
        title: "Memoization Decorator",
        description: "Cache function results to avoid recomputation.",
        code: 'import functools\n\ndef memoize(func):\n    cache = {}\n    @functools.wraps(func)\n    def wrapper(*args):\n        if args in cache:\n            print(f"Cache hit: {args}")\n            return cache[args]\n        print(f"Computing: {args}")\n        result = func(*args)\n        cache[args] = result\n        return result\n    return wrapper\n\n@memoize\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nprint(f"fib(10) = {fibonacci(10)}")\nprint(f"fib(10) again = {fibonacci(10)}")\n\n# Using built-in lru_cache\nfrom functools import lru_cache\n\n@lru_cache(maxsize=128)\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(f"factorial(10) = {factorial(10)}")',
        output:
          "Computing: (1,)\nComputing: (2,)\n...\nfib(10) = 55\nCache hit: (10,)\nfib(10) again = 55\nfactorial(10) = 3628800",
      },
      {
        title: "Access Control Decorator",
        description:
          "Create decorators that restrict function access based on permissions.",
        code: 'import functools\n\ndef require_permission(permission):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(user, *args, **kwargs):\n            if permission not in user.get("permissions", []):\n                print(f"Access denied: {user[\'name\']} lacks {permission}")\n                return None\n            return func(user, *args, **kwargs)\n        return wrapper\n    return decorator\n\n@require_permission("admin")\ndef delete_user(user, target_id):\n    print(f"User {target_id} deleted by {user[\'name\']}")\n\n@require_permission("edit")\ndef edit_document(user, doc_id):\n    print(f"Document {doc_id} edited by {user[\'name\']}")\n\nadmin = {"name": "Alice", "permissions": ["admin", "edit", "view"]}\neditor = {"name": "Bob", "permissions": ["edit", "view"]}\nviewer = {"name": "Charlie", "permissions": ["view"]}\n\ndelete_user(admin, 101)\ndelete_user(viewer, 101)\nedit_document(editor, 201)\nedit_document(viewer, 201)',
        output:
          "User 101 deleted by Alice\nAccess denied: Charlie lacks admin\nDocument 201 edited by Bob\nAccess denied: Charlie lacks edit",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a decorator @retry that retries a function up to N times if it raises an exception, with a delay between retries.",
        starterCode:
          'import functools\nimport time\n\ndef retry(max_attempts=3, delay=0.5):\n    # Decorator that retries on exception\n    pass\n\n@retry(max_attempts=3, delay=0.5)\ndef unstable_network_call():\n    import random\n    if random.random() < 0.7:  # 70% failure rate\n        raise ConnectionError("Network timeout")\n    return "Success!"\n\n# Test\nresult = unstable_network_call()\nprint(result)',
        expectedOutput: "Success! (or might fail after 3 retries)",
        hints: [
          "Use a loop for max_attempts",
          "Catch Exception (or specific exceptions)",
          "Use time.sleep(delay) between retries",
          "If all retries fail, raise the last exception",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a decorator @validate_args that validates function arguments based on type annotations.",
        starterCode:
          'import functools\n\ndef validate_args(func):\n    # Validate arguments based on type hints\n    pass\n\n@validate_args\ndef greet(name: str, age: int):\n    return f"{name} is {age} years old"\n\nprint(greet("Alice", 30))\nprint(greet("Bob", "twenty"))  # Should raise error',
        expectedOutput:
          "Alice is 30 years old\nTypeError: Argument age must be int, got str",
        hints: [
          "Use func.__annotations__ to get type hints",
          "Compare type of each arg with annotation",
          "Raise TypeError with descriptive message",
          "Use zip() to pair args with their annotations",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a decorator @count_calls that tracks how many times a function is called. Add a .reset() method to the decorated function to reset the counter.",
        starterCode:
          'import functools\n\ndef count_calls(func):\n    # Track call count\n    pass\n\n@count_calls\ndef hello(name):\n    return f"Hello {name}!"\n\nprint(hello("Alice"))\nprint(hello("Bob"))\nprint(f"Called {hello.calls} times")\nhello.reset()\nprint(hello("Charlie"))\nprint(f"Called {hello.calls} times")',
        expectedOutput:
          "Hello Alice!\nHello Bob!\nCalled 2 times\nHello Charlie!\nCalled 1 times",
        hints: [
          "Use a closure variable for count",
          "Add reset function as attribute of wrapper",
          "Use nonlocal to modify count variable",
          "wrapper.calls = count_calls_var",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is a closure?",
        options: [
          "A function that closes a file",
          "A nested function that remembers enclosing scope variables",
          "A function without a name",
          "A function that returns a value",
        ],
        answer: "A nested function that remembers enclosing scope variables",
        explanation:
          "A closure is a function that captures and remembers variables from its enclosing lexical scope, even after the outer function has finished executing.",
      },
      {
        type: "fill-blank",
        question: "The @ syntax above a function definition is called a ____",
        answer: "decorator",
        explanation:
          "The @decorator syntax is syntactic sugar for func = decorator(func), allowing you to modify function behavior without changing its code.",
      },
      {
        type: "mcq",
        question: "What does functools.wraps do?",
        options: [
          "Wraps function in error handling",
          "Copies metadata (name, doc) from original to wrapper",
          "Creates a new function",
          "Wraps arguments",
        ],
        answer: "Copies metadata (name, doc) from original to wrapper",
        explanation:
          "functools.wraps copies __name__, __doc__, __module__, and __dict__ from the original function to the wrapper function.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def decorator(func):\n    def wrapper():\n        print('A', end='')\n        func()\n        print('C', end='')\n    return wrapper\n\n@decorator\ndef func():\n    print('B', end='')\n\nfunc()",
        options: ["ABC", "CBA", "AC", "A"],
        answer: "ABC",
        explanation:
          "The decorator wraps func: wrapper prints 'A', then calls func (which prints 'B'), then prints 'C'. Output: ABC.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this decorator?",
        code: "def decorator(func):\n    def wrapper():\n        return func()\n    return wrapper",
        options: [
          "Missing functools.wraps",
          "Doesn't accept *args/**kwargs",
          "Missing return on wrapper",
          "Nothing wrong",
        ],
        answer: "Doesn't accept *args/**kwargs",
        explanation:
          "The wrapper doesn't accept *args and **kwargs, so it won't work with functions that take arguments. Always use *args, **kwargs in wrapper.",
      },
      {
        type: "fill-blank",
        question: "The int property that stores a function's name is ______",
        answer: "__name__",
        explanation:
          "func.__name__ returns the function's name as a string. functools.wraps preserves this metadata.",
      },
      {
        type: "mcq",
        question:
          "When stacking decorators @a @b def f(), which decorator runs first?",
        options: [
          "a runs first",
          "b runs first",
          "They run in parallel",
          "Only a runs",
        ],
        answer: "b runs first",
        explanation:
          "Decorators apply bottom-up: @b is applied to f first, then @a wraps the result. So b runs first, then a.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def outer(x):\n    def inner(y):\n        return x + y\n    return inner\n\nadd5 = outer(5)\nprint(add5(10))",
        options: ["5", "10", "15", "Error"],
        answer: "15",
        explanation:
          "This is a closure. inner remembers x=5 from outer's scope. add5(10) returns 5 + 10 = 15.",
      },
    ],
    funTask: {
      title: "Profiling & Caching System",
      description:
        "Build a function profiling system using decorators. Track execution time, call count, memory usage (approximate), and cache results with configurable TTL (time-to-live). Provide a report function to display statistics.",
      instructions: [
        "Create @profile decorator that tracks call count, total time, average time, and last call time",
        "Create @ttl_cache(seconds) decorator that caches results and invalidates after TTL expires",
        "Create @debug decorator that prints argument values and return value",
        "All decorators should use functools.wraps",
        "Provide a global report function that prints stats for all profiled functions",
        "Support stacking all three decorators on one function",
      ],
      starterCode:
        '# Profiling & Caching System\nimport functools\nimport time\n\n# Global registry for profiled functions\n_profile_registry = {}\n\ndef profile(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        # Track statistics\n        pass\n    \n    # Attach statistics to wrapper\n    wrapper.calls = 0\n    wrapper.total_time = 0\n    wrapper.avg_time = 0\n    wrapper.last_call = None\n    _profile_registry[func.__name__] = wrapper\n    return wrapper\n\ndef ttl_cache(seconds=60):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            # Cache with TTL\n            pass\n        return wrapper\n    return decorator\n\ndef debug(func):\n    # Print input and output\n    pass\n\ndef show_profile_report():\n    print("=== Profile Report ===")\n    for name, wrapper in _profile_registry.items():\n        print(f"{name}: {wrapper.calls} calls, {wrapper.total_time:.4f}s total, {wrapper.avg_time:.4f}s avg")\n\n# Test\n@profile\n@ttl_cache(seconds=2)\n@debug\ndef expensive_function(n):\n    time.sleep(0.1)\n    return n ** 2\n\nprint(expensive_function(5))\nprint(expensive_function(5))  # Should be cached\nprint(expensive_function(10))\ntime.sleep(3)  # Wait for cache to expire\nprint(expensive_function(5))  # Should recompute\nshow_profile_report()',
      expectedBehavior:
        "The decorator system profiles functions (tracking calls, timing), caches results with TTL, and provides a comprehensive statistics report.",
      hint: "Use dictionaries for caches. Store (result, timestamp) tuples. Check time.time() - timestamp > ttl to invalidate. Use __wrapped__ to access original function if needed.",
    },
    xpReward: 160,
  },
  {
    id: "comprehensions-deep-dive",
    index: 18,
    title: "Comprehensions Deep Dive",
    theory: [
      {
        title: "List Comprehensions Revisited",
        content:
          "List comprehensions are the most common type: [expression for item in iterable if condition]. They can replace map() and filter() with more readable syntax.\\n\\nNested list comprehensions can flatten matrices or create grids: [expr for row in matrix for cell in row]. The order of for clauses follows the nesting order — outer loops come first.\\n\\nComprehensions with multiple if conditions and nested loops can become complex. As a rule of thumb, if a comprehension has more than 2-3 loops or conditions, consider using a regular for loop or breaking it into multiple steps for readability.\\n\\nList comprehensions create the entire list in memory immediately. For large datasets, use generator expressions instead.",
        codeExample:
          '# Advanced list comprehensions\n# Matrix transpose\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\ntransposed = [[row[i] for row in matrix] for i in range(3)]\nprint("Transposed:", transposed)\n\n# Cartesian product\ncolors = ["red", "green", "blue"]\nsizes = ["S", "M", "L"]\nproducts = [(c, s) for c in colors for s in sizes]\nprint("Products:", products[:5], "...")\n\n# Multiple conditions\nnums = range(-5, 6)\nfiltered = [x for x in nums if x != 0 if x % 2 == 0]\nprint("Even non-zero:", filtered)\n\n# Conditional expression (ternary in comprehension)\nparity = ["Even" if x % 2 == 0 else "Odd" for x in range(10)]\nprint("Parity:", parity)\n\n# Nested list comprehension for prime generation\nn = 30\nprimes = [x for x in range(2, n) if all(x % y != 0 for y in range(2, int(x**0.5) + 1))]\nprint("Primes up to 30:", primes)',
      },
      {
        title: "Dictionary & Set Comprehensions",
        content:
          "Dictionary comprehensions: {key_expr: value_expr for item in iterable if condition}.\\n\\nSet comprehensions: {expression for item in iterable if condition}. Note the curly braces — Python infers whether it's a dict or set comprehension by the presence of the colon (:).\\n\\nThese are especially useful for: transforming data structures, filtering dictionaries, creating lookup tables, and deduplication with conditions.\\n\\nDictionary comprehensions can swap keys and values, filter by value, or create new keys from complex expressions.",
        codeExample:
          '# Dictionary comprehensions\n# Invert a dictionary\noriginal = {"a": 1, "b": 2, "c": 3}\ninverted = {v: k for k, v in original.items()}\nprint("Inverted:", inverted)\n\n# Filter dictionary\nscores = {"Alice": 85, "Bob": 92, "Charlie": 78, "Diana": 95}\npassed = {name: score for name, score in scores.items() if score >= 80}\nprint("Passing:", passed)\n\n# Transform values\ncelsius = {"Mon": 20, "Tue": 25, "Wed": 18}\nfahrenheit = {day: temp * 9/5 + 32 for day, temp in celsius.items()}\nprint("Fahrenheit:", fahrenheit)\n\n# Set comprehensions\nnums = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7]\nunique_squares = {x**2 for x in nums}\nprint("Unique squares:", unique_squares)\n\n# Filtered set\nwords = ["hello", "world", "python", "is", "cool"]\nlong_words = {w.upper() for w in words if len(w) > 3}\nprint("Long words:", long_words)',
      },
      {
        title: "Generator Expressions & Performance",
        content:
          "Generator expressions use parentheses: (expression for item in iterable). They produce values lazily — one at a time on demand. This makes them memory-efficient for large or infinite sequences.\\n\\nUse generator expressions when: iterating once, working with large datasets, or when you don't need the full list. Use list comprehensions when: you need random access, multiple passes, or the list is small.\\n\\nPerformance comparison: Generators use less memory but have similar speed per iteration. List comprehensions are slightly faster for small sequences but use more memory.\\n\\nYou can pass generator expressions directly to functions like sum(), max(), min(), any(), all() without extra parentheses.",
        codeExample:
          '# Generator expressions vs list comprehensions\nimport sys\n\n# Memory comparison\nlist_squares = [x**2 for x in range(1000)]\ngen_squares = (x**2 for x in range(1000))\nprint(f"List size: {sys.getsizeof(list_squares)} bytes")\nprint(f"Generator size: {sys.getsizeof(gen_squares)} bytes")\n\n# Generator in function calls\nnums = range(1, 101)\ntotal = sum(x**2 for x in nums if x % 2 == 0)\nprint(f"Sum of squares of evens 1-100: {total}")\n\n# any() and all() with generators\nvalues = [True, True, False, True]\nprint(f"All true? {all(v for v in values)}")  # False\nprint(f"Any true? {any(v for v in values)}")  # True\n\n# Prime check with generator\ndef is_prime(n):\n    return n > 1 and all(n % i != 0 for i in range(2, int(n**0.5) + 1))\n\nprint(f"Is 17 prime? {is_prime(17)}")\nprint(f"Is 24 prime? {is_prime(24)}")\n\n# Generator with next() for first match\nfirst_even_gt_50 = next((x for x in range(51, 100) if x % 2 == 0), None)\nprint(f"First even > 50: {first_even_gt_50}")',
      },
      {
        title: "Nested Comprehensions & Readability",
        content:
          "Nested comprehensions can produce multi-level data structures. A list of lists comprehension: [[expr for j in range(cols)] for i in range(rows)].\\n\\nFor complex nested comprehensions, breaking them into multiple lines improves readability. Each loop level typically gets its own line.\\n\\nComprehensions can simulate flatmap: [expr for sublist in list_of_lists for item in sublist] (equivalent to flattening then mapping).\\n\\nThere's a balance between concise code and readable code. If a comprehension is too complex, use a for loop instead. A good rule: if a comprehension requires a comment to understand, it's too complex.",
        codeExample:
          '# Multi-line nested comprehension\nmatrix = [\n    [i * 3 + j + 1 for j in range(3)]\n    for i in range(3)\n]\nprint("3x3 matrix:", matrix)\n\n# Identity matrix\nidentity = [\n    [1 if i == j else 0 for j in range(4)]\n    for i in range(4)\n]\nfor row in identity:\n    print(row)\n\n# Flatmap: words to characters\nwords = ["hello", "world", "python"]\nchars = [char for word in words for char in word]\nprint("Characters:", chars)\n\n# Group by category using dict comprehension with set\npeople = [\n    ("Alice", "dev"), ("Bob", "dev"),\n    ("Charlie", "qa"), ("Diana", "qa"),\n    ("Eve", "dev"), ("Frank", "pm")\n]\nfrom collections import defaultdict\ngroups = defaultdict(list)\nfor name, role in people:\n    groups[role].append(name)\nprint("Groups:", dict(groups))\n\n# Alternative: dict comprehension with setdefault\nresult = {}\nfor name, role in people:\n    result.setdefault(role, []).append(name)\nprint("Result:", result)',
      },
    ],
    examples: [
      {
        title: "Data Transformation Pipeline",
        description:
          "Use comprehensions to transform data through multiple stages.",
        code: 'data = [\n    {"name": "Alice", "score": 85, "grade": "B"},\n    {"name": "Bob", "score": 92, "grade": "A"},\n    {"name": "Charlie", "score": 78, "grade": "C"},\n    {"name": "Diana", "score": 95, "grade": "A"}\n]\n\n# Extract names of students with A grades\na_students = [s["name"] for s in data if s["grade"] == "A"]\nprint("A students:", a_students)\n\n# Create grade summary\ngrade_summary = {g: [s["name"] for s in data if s["grade"] == g] for g in set(s["grade"] for s in data)}\nprint("Grade summary:", grade_summary)\n\n# Compute score statistics with comprehension\nscores = [s["score"] for s in data]\navg = sum(scores) / len(scores)\nvariance = sum((x - avg) ** 2 for x in scores) / len(scores)\nprint(f"Avg: {avg:.1f}, Variance: {variance:.1f}")\n\n# Filter and transform\npassed = [\n    {**s, "status": "passed" if s["score"] >= 75 else "failed"}\n    for s in data\n    if s["score"] >= 70\n]\nprint("Passed students:", passed)',
        output:
          "A students: ['Bob', 'Diana']\nGrade summary: {'A': ['Bob', 'Diana'], 'B': ['Alice'], 'C': ['Charlie']}\nAvg: 87.5, Variance: 52.2\nPassed students: [{'name': 'Alice', 'score': 85, 'grade': 'B', 'status': 'passed'}, ...]",
      },
      {
        title: "Sudoku Validator",
        description: "Use comprehensions to validate a Sudoku board.",
        code: 'def is_valid_sudoku(board):\n    # Check rows\n    for row in board:\n        nums = [n for n in row if n != 0]\n        if len(nums) != len(set(nums)):\n            return False\n    \n    # Check columns\n    for col in range(9):\n        nums = [board[row][col] for row in range(9) if board[row][col] != 0]\n        if len(nums) != len(set(nums)):\n            return False\n    \n    # Check 3x3 boxes\n    for box_row in range(0, 9, 3):\n        for box_col in range(0, 9, 3):\n            nums = [\n                board[r][c]\n                for r in range(box_row, box_row + 3)\n                for c in range(box_col, box_col + 3)\n                if board[r][c] != 0\n            ]\n            if len(nums) != len(set(nums)):\n                return False\n    return True\n\nvalid = [\n    [5, 3, 0, 0, 7, 0, 0, 0, 0],\n    [6, 0, 0, 1, 9, 5, 0, 0, 0],\n    [0, 9, 8, 0, 0, 0, 0, 6, 0],\n    [8, 0, 0, 0, 6, 0, 0, 0, 3],\n    [4, 0, 0, 8, 0, 3, 0, 0, 1],\n    [7, 0, 0, 0, 2, 0, 0, 0, 6],\n    [0, 6, 0, 0, 0, 0, 2, 8, 0],\n    [0, 0, 0, 4, 1, 9, 0, 0, 5],\n    [0, 0, 0, 0, 8, 0, 0, 7, 9]\n]\n\nprint(f"Valid Sudoku: {is_valid_sudoku(valid)}")',
        output: "Valid Sudoku: True",
      },
      {
        title: "Word Frequency with Comprehension",
        description: "Analyze word frequency using comprehensions.",
        code: 'from collections import Counter\n\nparagraph = """\nPython is powerful and Python is easy to learn.\nPython has elegant syntax and is great for beginners.\n""".lower().split()\n\n# Clean punctuation\nimport string\nwords = [word.strip(string.punctuation) for word in paragraph if word]\n\n# Frequency with Counter\nfreq = Counter(words)\nprint("Most common:", freq.most_common(5))\n\n# All unique words starting with \'p\'\np_words = {word for word in words if word.startswith("p")}\nprint("P-words:", p_words)\n\n# Words that appear more than once\nmultiple = {word: count for word, count in freq.items() if count > 1}\nprint("Multiple occurrences:", multiple)\n\n# Group words by first letter\nfrom collections import defaultdict\ngrouped = defaultdict(set)\n[grouped[word[0]].add(word) for word in words]  # Side effect in comprehension (not recommended but possible)\nprint("Grouped by letter:", dict(grouped))',
        output:
          "Most common: [('python', 3), ('is', 3), ('and', 2), ('easy', 1), ('powerful', 1)]\nP-words: {'python', 'powerful'}\nMultiple occurrences: {'python': 3, 'is': 3, 'and': 2}\nGrouped by letter: {'p': {'python', 'powerful'}, 'i': {'is'}, ...}",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a single list comprehension that generates all prime numbers between 2 and N.",
        starterCode:
          "n = 50\n# Single comprehension for primes up to n\nprimes = []  # Your expression here\nprint(primes)",
        expectedOutput:
          "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]",
        hints: [
          "Use all(x % y != 0 for y in range(2, int(x**0.5)+1))",
          "Use nested comprehension: [x for x in range(2, n+1) if condition]",
          "The condition should check divisibility",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Given a list of strings, create a dictionary where keys are unique characters and values are lists of words that contain that character.",
        starterCode:
          'words = ["apple", "banana", "cherry", "date", "elderberry"]\n# Create character-to-words mapping\nchar_map = {}\nprint(char_map)',
        expectedOutput:
          "{'a': ['apple', 'banana', 'date'], 'b': ['banana'], 'c': ['cherry'], ...}",
        hints: [
          "Use a dict comprehension with setdefault",
          "For each word, loop through set(word) for unique chars",
          "Or use collections.defaultdict(list)",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Generate a multiplication table (10x10) using a nested list comprehension. Each cell should be the product of the row and column indices (1-indexed).",
        starterCode:
          '# 10x10 multiplication table\nmult_table = []\n# Your comprehension here\nfor row in mult_table:\n    print(" ".join(f"{n:3}" for n in row))',
        expectedOutput:
          "  1   2   3   4   5   6   7   8   9  10\n  2   4   6   8  10  12  14  16  18  20\n...\n 10  20  30  40  50  60  70  80  90 100",
        hints: [
          "Use [[i*j for j in range(1, 11)] for i in range(1, 11)]",
          "Nested comprehensions: outer loop = rows, inner loop = columns",
          "Format output with f-strings or str.rjust()",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a function that takes a list of dictionaries and returns a new list with duplicate dictionaries removed, using a set comprehension (remember dicts are unhashable — use a workaround).",
        starterCode:
          'data = [\n    {"id": 1, "name": "Alice"},\n    {"id": 2, "name": "Bob"},\n    {"id": 1, "name": "Alice"},  # Duplicate\n    {"id": 3, "name": "Charlie"},\n    {"id": 2, "name": "Bob"}     # Duplicate\n]\n\ndef remove_duplicates(items):\n    # Remove duplicate dicts\n    pass\n\nprint(remove_duplicates(data))',
        expectedOutput:
          "[{'id': 1, 'name': 'Alice'}, {'id': 2, 'name': 'Bob'}, {'id': 3, 'name': 'Charlie'}]",
        hints: [
          "Convert each dict to a tuple of items to make it hashable",
          "Use a set comprehension with frozenset(item.items())",
          "Convert back to dict",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What is the difference between [x for x in range(5)] and (x for x in range(5))?",
        options: [
          "No difference",
          "First is list, second is generator",
          "First is tuple, second is list",
          "Both are lists",
        ],
        answer: "First is list, second is generator",
        explanation:
          "Square brackets create a list comprehension (eager evaluation). Parentheses create a generator expression (lazy evaluation).",
      },
      {
        type: "fill-blank",
        question: "A set comprehension uses ____ brackets.",
        answer: "curly",
        explanation:
          "Set comprehensions use curly braces {} — same as dictionary comprehensions. Python distinguishes them by the presence of a colon.",
      },
      {
        type: "mcq",
        question:
          "Given scores = {'a': 85, 'b': 92, 'c': 78}, what does {v: k for k, v in scores.items()} do?",
        options: [
          "Sorts the dict",
          "Swaps keys and values",
          "Filters low scores",
          "Creates a copy",
        ],
        answer: "Swaps keys and values",
        explanation:
          "The dict comprehension loops through items and swaps key-value pairs: {85: 'a', 92: 'b', 78: 'c'}.",
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "nums = [1, 2, 3, 4, 5]\nresult = [x**2 for x in nums if x % 2 == 0]\nprint(result)",
        options: ["[1, 4, 9, 16, 25]", "[4, 16]", "[2, 4]", "[1, 9, 25]"],
        answer: "[4, 16]",
        explanation:
          "x % 2 == 0 filters to even numbers (2, 4). Their squares are 4 and 16.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "result = {x: x**2 for x in range(5)}\nprint(result)",
        options: [
          "Should use [] not {}",
          "Missing condition",
          "Nothing wrong",
          "x is not defined",
        ],
        answer: "Nothing wrong",
        explanation:
          "This is a valid dictionary comprehension creating {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}.",
      },
      {
        type: "fill-blank",
        question: "Generator expressions use ____ instead of square brackets.",
        answer: "parentheses",
        explanation:
          "Generator expressions are enclosed in parentheses (), unlike list comprehensions which use square brackets [].",
      },
      {
        type: "mcq",
        question: "What does sum(x**2 for x in range(5)) return?",
        options: ["30", "55", "25", "225"],
        answer: "30",
        explanation: "Squares: 0, 1, 4, 9, 16. Sum = 0 + 1 + 4 + 9 + 16 = 30.",
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "matrix = [[1, 2], [3, 4], [5, 6]]\nflat = [num for row in matrix for num in row]\nprint(flat)",
        options: [
          "[[1, 2], [3, 4], [5, 6]]",
          "[1, 2, 3, 4, 5, 6]",
          "Error",
          "[(1, 2), (3, 4), (5, 6)]",
        ],
        answer: "[1, 2, 3, 4, 5, 6]",
        explanation:
          "The nested comprehension iterates through rows first, then through each element in each row, flattening the 2D list.",
      },
    ],
    funTask: {
      title: "Data Analysis with Comprehensions",
      description:
        "Use comprehensions exclusively to analyze a dataset of e-commerce orders. Compute statistics, filter transactions, group by categories, and generate a summary report without using any traditional for loops (only comprehensions).",
      instructions: [
        "Create a dataset of orders: each order has order_id, customer, items (list of dicts with name, price, quantity), date",
        "Use list comprehensions to extract all items across all orders (flatten)",
        "Use dictionary comprehensions to compute total revenue per customer",
        "Use set comprehensions to find all unique product names",
        "Use dict comprehension to group orders by month",
        "Compute average order value using a generator expression",
        "Find the top-spending customer using max() with a generator",
      ],
      starterCode:
        '# Data Analysis with Comprehensions\nfrom collections import defaultdict\nfrom datetime import datetime\n\n# Sample order data\norders = [\n    {\n        "order_id": 1,\n        "customer": "Alice",\n        "date": "2024-01-15",\n        "items": [\n            {"name": "Laptop", "price": 1200, "quantity": 1},\n            {"name": "Mouse", "price": 25, "quantity": 2}\n        ]\n    },\n    {\n        "order_id": 2,\n        "customer": "Bob",\n        "date": "2024-01-20",\n        "items": [\n            {"name": "Keyboard", "price": 80, "quantity": 1},\n            {"name": "Monitor", "price": 350, "quantity": 1}\n        ]\n    },\n    {\n        "order_id": 3,\n        "customer": "Alice",\n        "date": "2024-02-10",\n        "items": [\n            {"name": "Laptop", "price": 1200, "quantity": 1},\n            {"name": "Headphones", "price": 150, "quantity": 1}\n        ]\n    },\n    {\n        "order_id": 4,\n        "customer": "Charlie",\n        "date": "2024-01-25",\n        "items": [\n            {"name": "Mouse", "price": 25, "quantity": 3}\n        ]\n    }\n]\n\n# Your comprehension-based analysis here\n\n# 1. All items flat list\nall_items = [item for order in orders for item in order["items"]]\n\n# 2. Total revenue per customer\nrevenue_per_customer = {}\n\n# 3. Unique products\nunique_products = set()\n\n# 4. Orders per month\norders_per_month = {}\n\n# 5. Average order value using generator\navg_order_value = 0\n\n# 6. Top customer\ntop_customer = ""\n\nprint(f"Total revenue: ${sum(item[\"price\"] * item[\"quantity\"] for order in orders for item in order[\"items\"]):.2f}")\nprint(f"Unique products: {unique_products}")\nprint(f"Revenue per customer: {revenue_per_customer}")\nprint(f"Orders per month: {orders_per_month}")\nprint(f"Average order value: ${avg_order_value:.2f}")\nprint(f"Top customer: {top_customer}")\n',
      expectedBehavior:
        "The program uses comprehensions (no explicit for loops) to analyze the order data and produce a comprehensive summary report.",
      hint: "Flatten item lists with [item for order in orders for item in order['items']]. Use dict comprehension with sum() for revenue per customer. Parse month from date string with .split('-')[1].",
    },
    xpReward: 150,
  },
  {
    id: "regular-expressions",
    index: 19,
    title: "Regular Expressions",
    theory: [
      {
        title: "Regex Basics & Patterns",
        content:
          'Regular expressions (regex) are patterns for matching text. Python\'s re module provides functions: re.match() (from start), re.search() (anywhere), re.findall() (all matches), re.finditer() (match objects), re.sub() (replace), re.split() (split).\\n\\nBasic patterns: literal characters match themselves, . matches any char except newline, \\\\d digit, \\\\w word char, \\\\s whitespace, \\\\D non-digit, \\\\W non-word, \\\\S non-whitespace.\\n\\nQuantifiers: * (0+), + (1+), ? (0 or 1), {n} (exactly n), {n,} (n+), {n,m} (n to m).\\n\\nAnchors: ^ (start of string), $ (end), \\\\b (word boundary).\\n\\nUse raw strings (r"pattern") to avoid escape issues.',
        codeExample:
          "import re\n\n# Basic matching\ntext = \"My email is alice@example.com and bob@test.org\"\n\n# Find all emails\nemails = re.findall(r'\\w+@\\w+\\.\\w+', text)\nprint(\"Emails:\", emails)\n\n# Search (first match)\nmatch = re.search(r'\\w+@\\w+\\.\\w+', text)\nif match:\n    print(f\"Found: {match.group()} at position {match.start()}-{match.end()}\")\n\n# Match from start\nprint(re.match(r'My', text))  # Match object\nprint(re.match(r'email', text))  # None\n\n# Splitting\nparts = re.split(r'[,\\.!?\\s]+', text)\nprint(\"Split:\", parts)\n\n# Substitution\ncensored = re.sub(r'\\w+@\\w+\\.\\w+', '[EMAIL]', text)\nprint(\"Censored:\", censored)",
      },
      {
        title: "Groups, Lookarounds & Flags",
        content:
          "Groups (parentheses) capture parts of a match. Use .group(0) for full match, .group(1) for first group, etc. Named groups: (?P<name>...).\\n\\nLookarounds are zero-width assertions: (?=...) lookahead (followed by), (?!...) negative lookahead, (?<=...) lookbehind (preceded by), (?<!...) negative lookbehind.\\n\\nFlags modify matching behavior: re.IGNORECASE (case insensitive), re.MULTILINE (^/$ match lines), re.DOTALL (. matches newline), re.VERBOSE (whitespace/comments in pattern).\\n\\nCombine flags with |: re.IGNORECASE | re.MULTILINE.",
        codeExample:
          "import re\n\n# Groups\ntext = \"Alice: 555-1234, Bob: 555-5678\"\npattern = r'(\\w+): (\\d{3}-\\d{4})'\nfor match in re.finditer(pattern, text):\n    print(f\"Name: {match.group(1)}, Phone: {match.group(2)}\")\n\n# Named groups\npattern2 = r'(?P<name>\\w+): (?P<phone>\\d{3}-\\d{4})'\nmatch = re.search(pattern2, text)\nprint(f\"Named: {match.group('name')} - {match.group('phone')}\")\n\n# Lookahead: digits followed by 'px'\npixels = \"100px 200px 300pt 150px\"\npx_values = re.findall(r'\\d+(?=px)', pixels)\nprint(\"Pixels:\", px_values)\n\n# Lookbehind: price after $\nprices = \"$10.99 $25.50 €15.00 $5.99\"\ndollar_prices = re.findall(r'(?<=\\$)\\d+\\.\\d{2}', prices)\nprint(\"Dollar prices:\", dollar_prices)\n\n# Flags\ntext2 = \"Hello\\nWorld\\nhello\"\nprint(re.findall(r'^hello', text2, re.IGNORECASE | re.MULTILINE))\n\n# Verbose pattern\npattern_verbose = re.compile(r'''\n    (\\w+)       # Name\n    :\\s*        # Colon and optional space\n    (\\d{3}-\\d{4})  # Phone number\n''', re.VERBOSE)\nprint(pattern_verbose.findall(text))",
      },
      {
        title: "Practical Regex Applications",
        content:
          "Regex is widely used for: validating input (emails, phone numbers, passwords), parsing structured text (logs, CSV, config files), web scraping, text preprocessing, and search-and-replace operations.\\n\\nCompiled patterns with re.compile() are more efficient when reusing the same pattern. They also support additional attributes and methods.\\n\\nPython's regex engine uses backtracking, which can cause catastrophic backtracking on certain patterns (like nested quantifiers). Be mindful of pattern complexity.\\n\\nFor very complex parsing, consider using dedicated parsers instead of regex (like HTML with BeautifulSoup, JSON with json module).",
        codeExample:
          "import re\n\n# Email validation\ndef is_valid_email(email):\n    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'\n    return bool(re.match(pattern, email))\n\nemails = [\"alice@example.com\", \"bob@test\", \"charlie@site.org\", \"not_an_email\"]\nfor e in emails:\n    print(f\"{e}: {is_valid_email(e)}\")\n\n# Phone number extraction\ntext = \"Call me at (555) 123-4567 or 555.987.6543\"\nphones = re.findall(r'\\(?\\d{3}\\)?[.\\-\\s]?\\d{3}[.\\-\\s]?\\d{4}', text)\nprint(\"Phone numbers:\", phones)\n\n# Log parsing\nlog_line = \"2024-01-15 10:30:45 ERROR: Connection timeout on port 8080\"\npattern = r'(?P<date>\\S+) (?P<time>\\S+) (?P<level>\\w+): (?P<message>.+)'\nmatch = re.match(pattern, log_line)\nif match:\n    print(f\"Level: {match.group('level')}\")\n    print(f\"Message: {match.group('message')}\")\n\n# Password strength\ndef password_strength(password):\n    score = 0\n    if len(password) >= 8: score += 1\n    if re.search(r'[a-z]', password): score += 1\n    if re.search(r'[A-Z]', password): score += 1\n    if re.search(r'\\d', password): score += 1\n    if re.search(r'[!@#$%^&*(),.?\":{}|<>]', password): score += 1\n    return score\n\nprint(f\"'Pass123!' strength: {password_strength('Pass123!')}/5\")\nprint(f\"'weak' strength: {password_strength('weak')}/5\")",
      },
    ],
    examples: [
      {
        title: "Data Extraction from Logs",
        description: "Extract structured data from server log entries.",
        code: 'import re\n\nlogs = """\n192.168.1.1 - alice [10/Jan/2024:13:55:36] "GET /index.html HTTP/1.1" 200 2326\n192.168.1.2 - bob [10/Jan/2024:14:02:10] "POST /login HTTP/1.1" 401 1234\n192.168.1.1 - alice [10/Jan/2024:14:05:22] "GET /dashboard HTTP/1.1" 200 5432\n10.0.0.1 - - [10/Jan/2024:15:00:00] "GET /health HTTP/1.1" 200 50\n"""\n\n# Parse each log line\npattern = r\'(?P<ip>\\S+) \\S+ (?P<user>\\S+) \\[(?P<date>[^\\]]+)\\] "(?P<method>\\w+) (?P<path>\\S+) \\S+" (?P<status>\\d+) (?P<size>\\d+)\'\n\nfor match in re.finditer(pattern, logs):\n    print(f"{match.group(\'ip\')} - {match.group(\'user\')} - {match.group(\'method\')} {match.group(\'path\')} - {match.group(\'status\')}")\n\n# Find all 200 responses\nsuccessful = re.findall(r\'"\\w+ \\S+ \\S+" 200 \\d+\', logs)\nprint(f"\\nSuccessful requests: {len(successful)}")\n\n# Count unique IPs\nips = set(re.findall(r\'^\\S+\', logs, re.MULTILINE))\nprint(f"Unique IPs: {ips}")',
        output:
          "192.168.1.1 - alice - GET /index.html - 200\n192.168.1.2 - bob - POST /login - 401\n192.168.1.1 - alice - GET /dashboard - 200\n10.0.0.1 - - GET /health - 200\n\nSuccessful requests: 3\nUnique IPs: {'10.0.0.1', '192.168.1.1', '192.168.1.2'}",
      },
      {
        title: "HTML Tag Stripper",
        description: "Remove HTML tags and extract text content.",
        code: 'import re\n\nhtml = """\n<div class="content">\n    <h1>Welcome</h1>\n    <p>This is <b>important</b> text.</p>\n    <ul>\n        <li>Item 1</li>\n        <li>Item 2</li>\n    </ul>\n</div>\n"""\n\n# Remove all HTML tags\ntext = re.sub(r"<[^>]+>", "", html)\nprint("Plain text:")\nprint(text.strip())\n\n# Extract specific tags\nlinks = re.findall(r\'<a\\s+href="([^"]+)"\\s*>(.*?)</a>\', """\n    <a href="https://example.com">Example Site</a>\n    <a href="/about">About Us</a>\n""")\nprint("\\nLinks:")\nfor url, text in links:\n    print(f"  {text}: {url}")\n\n# Clean whitespace\nclean = re.sub(r\'\\s+\', \' \', text).strip()\nprint("\\nCleaned:", clean)',
        output:
          "Plain text:\nWelcome\nThis is important text.\nItem 1\nItem 2\n\nLinks:\n  Example Site: https://example.com\n  About Us: /about\n\nCleaned: Welcome This is important text. Item 1 Item 2",
      },
      {
        title: "Date Format Converter",
        description:
          "Convert dates between different formats using regex substitution with groups.",
        code: 'import re\n\ndef convert_date_format(text):\n    # Convert MM/DD/YYYY to YYYY-MM-DD\n    pattern = r\'(\\d{2})/(\\d{2})/(\\d{4})\'\n    return re.sub(pattern, r\'\\3-\\1-\\2\', text)\n\ndef convert_to_dmy(text):\n    # Convert YYYY-MM-DD to DD/MM/YYYY\n    pattern = r\'(\\d{4})-(\\d{2})-(\\d{2})\'\n    return re.sub(pattern, r\'\\3/\\2/\\1\', text)\n\n# Test\ntext1 = "Event on 01/15/2024 and another on 12/25/2024"\nprint(f"Original: {text1}")\nprint(f"ISO format: {convert_date_format(text1)}")\n\ntext2 = "Conference on 2024-06-15 and workshop on 2024-07-20"\nprint(f"\\nOriginal: {text2}")\nprint(f"US format: {convert_to_dmy(text2)}")\n\n# Named groups for clarity\ndef reformat_date(text):\n    pattern = r\'(?P<month>\\d{2})/(?P<day>\\d{2})/(?P<year>\\d{4})\'\n    return re.sub(pattern, r\'\\g<year>-\\g<month>-\\g<day>\', text)\n\nprint(f"\\nNamed groups: {reformat_date(text1)}")',
        output:
          "Original: Event on 01/15/2024 and another on 12/25/2024\nISO format: Event on 2024-01-15 and another on 2024-12-25\n\nOriginal: Conference on 2024-06-15 and workshop on 2024-07-20\nUS format: 15/06/2024 and 20/07/2024\n\nNamed groups: Event on 2024-01-15 and another on 2024-12-25",
      },
    ],
    challenges: [
      {
        prompt:
          "Write a function is_valid_url(url) that validates if a string is a valid HTTP/HTTPS URL using regex.",
        starterCode:
          'import re\n\ndef is_valid_url(url):\n    # Check if url matches URL pattern\n    pattern = r\'\'\n    # Your pattern here\n    return bool(re.match(pattern, url))\n\nurls = [\n    "https://example.com",\n    "http://site.org/path",\n    "ftp://files.com",\n    "not-a-url",\n    "https://",\n    "https://www.example.com/path?query=value#fragment"\n]\nfor u in urls:\n    print(f"{u}: {is_valid_url(u)}")',
        expectedOutput:
          "https://example.com: True\nhttp://site.org/path: True\nftp://files.com: False\nnot-a-url: False\nhttps://: False\nhttps://www.example.com/path?query=value#fragment: True",
        hints: [
          "Pattern should start with https?://",
          "Domain: [a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
          "Optional path, query, fragment at end",
          "Use ^ and $ anchors",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Write a function that extracts all hashtags (#word) and mentions (@user) from a social media post.",
        starterCode:
          'import re\n\ndef extract_social(text):\n    # Extract hashtags and mentions\n    hashtags = []\n    mentions = []\n    # Your regex here\n    return {"hashtags": hashtags, "mentions": mentions}\n\npost = "Just had an amazing #vacation with @alice and @bob! #fun #travel #2024"\nresult = extract_social(post)\nprint(result)',
        expectedOutput:
          "{'hashtags': ['#vacation', '#fun', '#travel', '#2024'], 'mentions': ['@alice', '@bob']}",
        hints: [
          "Hashtag pattern: r'#\\w+'",
          "Mention pattern: r'@\\w+'",
          "Use re.findall() for both",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a function that validates a strong password: at least 8 characters, contains uppercase, lowercase, digit, and special character.",
        starterCode:
          'import re\n\ndef is_strong_password(password):\n    # Validate password strength\n    pass\n\ntests = [\n    ("weak", False),\n    ("OnlyLetters", False),\n    ("WithNumbers1", False),\n    ("Str0ng!Pass", True),\n    ("Short1A!", False)  # Too short\n]\n\nfor pw, expected in tests:\n    result = is_strong_password(pw)\n    print(f"\'{pw}\': {result} (expected {expected})")',
        expectedOutput:
          "'weak': False (expected False)\n'OnlyLetters': False (expected False)\n'WithNumbers1': False (expected False)\n'Str0ng!Pass': True (expected True)\n'Short1A!': False (expected False)",
        hints: [
          "Use multiple lookaheads: (?=.*[a-z]), (?=.*[A-Z]), (?=.*\\d), (?=.*[!@#$%^&*])",
          "Check length with .{8,}",
          "Use a single pattern with all lookaheads",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "Which function finds ALL non-overlapping matches of a pattern in a string?",
        options: [
          "re.match()",
          "re.search()",
          "re.findall()",
          "re.fullmatch()",
        ],
        answer: "re.findall()",
        explanation:
          "re.findall() returns a list of all non-overlapping matches in the string as strings or tuples of groups.",
      },
      {
        type: "fill-blank",
        question: "In regex, \\\\d matches any ____ character.",
        answer: "digit",
        explanation:
          "\\\\d is a shorthand character class that matches any digit (0-9). Equivalent to [0-9].",
      },
      {
        type: "mcq",
        question: "What does the 'r' in r\"pattern\" mean?",
        options: [
          "Reversed string",
          "Raw string (no escape processing)",
          "Repeated pattern",
          "Regular expression",
        ],
        answer: "Raw string (no escape processing)",
        explanation:
          'Raw strings (r"...") treat backslashes as literal characters, avoiding the need to double-escape them for regex patterns.',
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "import re\ntext = 'cat, bat, rat, hat'\nprint(re.findall(r'[cr]at', text))",
        answer: "['cat', 'rat']",
        explanation:
          "The character class [cr] matches either 'c' or 'r' before 'at', giving 'cat' and 'rat'.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this code?",
        code: "import re\nprint(re.match(r'\\d+', 'abc123'))",
        options: [
          "match() only checks from start",
          "Pattern is wrong",
          "Should use search()",
          "Nothing wrong",
        ],
        answer: "match() only checks from start",
        explanation:
          "re.match() only checks the beginning of the string. 'abc123' doesn't start with digits. Use re.search() to find anywhere.",
      },
      {
        type: "fill-blank",
        question: "The escape sequence for a word boundary is \\\\____",
        answer: "b",
        explanation:
          "\\\\b matches a word boundary (the position between a word character and a non-word character).",
      },
      {
        type: "mcq",
        question: "What does the ? quantifier mean in regex?",
        options: ["One or more", "Zero or one", "Zero or more", "Exactly one"],
        answer: "Zero or one",
        explanation:
          "The ? quantifier matches the preceding element zero or one time, making it optional.",
      },
      {
        type: "code-output",
        question: "What does this output?",
        code: "import re\ntext = 'hello world'\nprint(re.sub(r'(\\w+)', r'\\1_\\1', text))",
        answer: "hello_hello world_world",
        explanation:
          "re.sub() replaces each match with a doubled version. Each word (\\w+) is replaced by itself_itself: 'hello_hello world_world'.",
      },
    ],
    funTask: {
      title: "Log File Analyzer",
      description:
        "Build a comprehensive log file analyzer using regex. Parse a simulated server log file, extract errors, count occurrences by IP, generate statistics, and output a formatted report.",
      instructions: [
        "Create a simulated multi-line server log string with various log levels (INFO, WARN, ERROR, DEBUG)",
        "Use regex to extract: timestamp, log level, IP address, message, and module name",
        "Count occurrences of each log level",
        "Find the top 3 most common error messages",
        "Identify IPs with the most requests",
        "Extract all timestamps and find the time range",
        "Generate alerts for patterns like 'timeout' or 'failed'",
        "Output a formatted analysis report",
      ],
      starterCode:
        '# Log File Analyzer\nimport re\nfrom collections import Counter\n\n# Simulated log data\nlog_data = \"\"\"\n2024-01-15 08:23:45 INFO  [192.168.1.1] module.auth: User alice logged in\n2024-01-15 08:24:12 INFO  [192.168.1.2] module.auth: User bob logged in\n2024-01-15 08:25:30 ERROR [192.168.1.1] module.db: Connection timeout on database pool\n2024-01-15 08:26:01 WARN  [192.168.1.3] module.cache: Cache miss for key user_123\n2024-01-15 08:27:15 ERROR [192.168.1.1] module.db: Query execution failed: deadlock detected\n2024-01-15 08:28:00 DEBUG [192.168.1.2] module.api: Request payload: {"id": 42}\n2024-01-15 08:28:45 INFO  [192.168.1.4] module.auth: User charlie logged in\n2024-01-15 08:29:30 ERROR [192.168.1.1] module.network: Connection refused on port 8080\n2024-01-15 08:30:00 WARN  [192.168.1.3] module.cache: Evicting stale entry\n2024-01-15 08:31:15 INFO  [192.168.1.2] module.auth: User bob logged out\n\"\"\"\n\n# Pattern for parsing log lines\nlog_pattern = r\'(?P<timestamp>\\S+ \\S+) (?P<level>\\w+)  \\[(?P<ip>\\S+)\\] (?P<module>\\S+): (?P<message>.+)\'\n\n# Your analysis here\n\nprint("=== Log Analysis Report ===")\n\n# Log level counts\nprint("\\nLog Level Counts:")\n\n# Top error messages\nprint("\\nTop Error Messages:")\n\n# Most active IPs\nprint("\\nMost Active IPs:")\n\n# Alerts\nprint("\\nAlerts (timeout/failed):")\n',
      expectedBehavior:
        "The log analyzer parses structured log data and produces a comprehensive report with level counts, common errors, active IPs, and alerts.",
      hint: "Use re.finditer() with named groups. Use Counter from collections for frequency counts. Use nested loops or dict comprehensions for grouped statistics.",
    },
    xpReward: 160,
  },
  {
    id: "working-with-apis-json",
    index: 20,
    title: "Working with APIs & JSON",
    theory: [
      {
        title: "Understanding APIs & HTTP",
        content:
          "An API (Application Programming Interface) allows different software systems to communicate. Web APIs use HTTP protocol with methods: GET (retrieve), POST (create), PUT (update), DELETE (remove).\\n\\nAPI responses are typically in JSON format. APIs use endpoints (URLs) and often require authentication via API keys or tokens.\\n\\nPython's urllib.request is built-in, but the requests library (third-party) is much easier to use. It handles JSON parsing, headers, authentication, and error codes.\\n\\nHTTP status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Internal Server Error.\\n\\nIn this course, we simulate API calls using local JSON files since we may not have internet access.",
        codeExample:
          '# Using urllib (built-in)\nimport urllib.request\nimport json\n\n# Simulated: reading from a local JSON file as if it were an API response\nwith open("api_response.json", "w") as f:\n    json.dump({"users": [{"id": 1, "name": "Alice"}]}, f)\n\n# Read and parse as if from API\nwith open("api_response.json", "r") as f:\n    data = json.load(f)\n    print(data)\n\n# Using requests library (requires pip install requests)\n# import requests\n# response = requests.get("https://api.example.com/users")\n# if response.status_code == 200:\n#     data = response.json()\n#     print(data)\n\n# Simulated API call function\ndef simulate_api_call(endpoint):\n    fake_responses = {\n        "/users": {"users": [{"id": 1, "name": "Alice"}, {"id": 2, "name": "Bob"}]},\n        "/posts": {"posts": [{"id": 1, "title": "Hello", "body": "World"}]}\n    }\n    return fake_responses.get(endpoint, {"error": "Not found"})\n\nprint(simulate_api_call("/users"))',
      },
      {
        title: "Processing JSON Data",
        content:
          "JSON (JavaScript Object Notation) is a lightweight data interchange format. Python's json module converts between JSON and Python objects:\\n\\nJSON object -> Python dict\\nJSON array -> Python list\\nJSON string -> Python str\\nJSON number -> Python int/float\\nJSON boolean -> Python bool\\nJSON null -> Python None\\n\\nMost APIs return nested JSON structures. Use dictionary and list operations to extract specific fields. JSONPath-like navigation: data['results'][0]['name'].\\n\\nHandle missing keys with .get() method. Use try/except for JSON decoding errors.\\n\\nPagination: many APIs return paginated results with 'next' or 'page' fields. Loop through pages to collect all data.",
        codeExample:
          'import json\n\n# Complex nested JSON (simulated)\napi_response = {\n    "status": "success",\n    "data": {\n        "users": [\n            {\n                "id": 1,\n                "name": "Alice",\n                "email": "alice@example.com",\n                "address": {\n                    "city": "New York",\n                    "zip": "10001"\n                },\n                "tags": ["admin", "premium"]\n            },\n            {\n                "id": 2,\n                "name": "Bob",\n                "email": "bob@example.com",\n                "address": {\n                    "city": "Los Angeles",\n                    "zip": "90001"\n                },\n                "tags": ["user"]\n            }\n        ],\n        "total": 2,\n        "page": 1\n    }\n}\n\n# Extract specific data\nusers = api_response[\'data\'][\'users\']\nfor user in users:\n    print(f"{user[\'name\']} - {user[\'email\']} - {user[\'address\'][\'city\']}")\n\n# Safe extraction with .get()\nfor user in users:\n    city = user.get(\'address\', {}).get(\'city\', \'Unknown\')\n    print(f"{user[\'name\']} lives in {city}")\n\n# Filter by condition\nadmins = [u[\'name\'] for u in users if \'admin\' in u.get(\'tags\', [])]\nprint(f"Admins: {admins}")\n\n# Pretty print\nprint(json.dumps(api_response, indent=2))',
      },
      {
        title: "Simulated REST API Client",
        content:
          "We'll build a simulated API client that mimics REST API behavior using local JSON files. This teaches the same patterns without requiring network access.\\n\\nCRUD operations correspond to HTTP methods:\\n- GET /resource -> list all\\n- GET /resource/id -> get one\\n- POST /resource -> create\\n- PUT /resource/id -> update\\n- DELETE /resource/id -> delete\\n\\nError handling: simulate 404, 400, 500 responses.\\n\\nRate limiting: simulate 429 Too Many Requests.\\n\\nAuthentication: simulate token-based auth with a simple header check.",
        codeExample:
          'import json\nimport os\n\n# Simulated API Client\nclass SimulatedAPI:\n    def __init__(self, data_file):\n        self.data_file = data_file\n        self._load_data()\n    \n    def _load_data(self):\n        if os.path.exists(self.data_file):\n            with open(self.data_file, \'r\') as f:\n                self.data = json.load(f)\n        else:\n            self.data = []\n            self._save()\n    \n    def _save(self):\n        with open(self.data_file, \'w\') as f:\n            json.dump(self.data, f, indent=2)\n    \n    def get_all(self):\n        return {"status": 200, "data": self.data, "count": len(self.data)}\n    \n    def get_by_id(self, item_id):\n        for item in self.data:\n            if item[\'id\'] == item_id:\n                return {"status": 200, "data": item}\n        return {"status": 404, "error": "Not found"}\n    \n    def create(self, item):\n        item[\'id\'] = max([i[\'id\'] for i in self.data], default=0) + 1\n        self.data.append(item)\n        self._save()\n        return {"status": 201, "data": item}\n    \n    def update(self, item_id, updates):\n        for item in self.data:\n            if item[\'id\'] == item_id:\n                item.update(updates)\n                self._save()\n                return {"status": 200, "data": item}\n        return {"status": 404, "error": "Not found"}\n    \n    def delete(self, item_id):\n        for i, item in enumerate(self.data):\n            if item[\'id\'] == item_id:\n                deleted = self.data.pop(i)\n                self._save()\n                return {"status": 200, "data": deleted}\n        return {"status": 404, "error": "Not found"}\n\n# Usage\napi = SimulatedAPI("todos.json")\nprint(api.create({"title": "Learn Python", "completed": False}))\nprint(api.get_all())\nprint(api.update(1, {"completed": True}))\nprint(api.delete(1))',
      },
    ],
    examples: [
      {
        title: "Fetch and Filter Users",
        description:
          "Simulate fetching users from an API and filtering by criteria.",
        code: 'import json\n\n# Simulated API data\nusers_data = {\n    "users": [\n        {"id": 1, "name": "Alice", "age": 25, "city": "NYC", "active": True},\n        {"id": 2, "name": "Bob", "age": 30, "city": "LA", "active": False},\n        {"id": 3, "name": "Charlie", "age": 28, "city": "NYC", "active": True},\n        {"id": 4, "name": "Diana", "age": 22, "city": "Chicago", "active": True},\n        {"id": 5, "name": "Eve", "age": 35, "city": "NYC", "active": False}\n    ]\n}\n\ndef fetch_users():\n    return users_data\n\ndef filter_by_city(users, city):\n    return [u for u in users if u[\'city\'] == city]\n\ndef get_active_users(users):\n    return [u for u in users if u[\'active\']]\n\ndef average_age(users):\n    ages = [u[\'age\'] for u in users]\n    return sum(ages) / len(ages) if ages else 0\n\nresponse = fetch_users()\nusers = response[\'users\']\n\nprint(f"Total users: {len(users)}")\nprint(f"Active users: {len(get_active_users(users))}")\nprint(f"Average age: {average_age(users):.1f}")\nprint(f"NYC users: {[u[\'name\'] for u in filter_by_city(users, \'NYC\')]}")\nprint(f"LA users: {[u[\'name\'] for u in filter_by_city(users, \'LA\')]}")',
        output:
          "Total users: 5\nActive users: 3\nAverage age: 28.0\nNYC users: ['Alice', 'Charlie', 'Eve']\nLA users: ['Bob']",
      },
      {
        title: "Weather API Simulator",
        description: "Simulate a weather API with forecast data.",
        code: 'import json\nfrom datetime import datetime, timedelta\nimport random\n\ndef simulate_weather_api(city):\n    """Simulate a weather API response."""\n    random.seed(hash(city) % 10000)\n    return {\n        "location": {\n            "name": city,\n            "country": "USA",\n            "lat": random.uniform(25, 48),\n            "lon": random.uniform(-122, -73)\n        },\n        "current": {\n            "temp_c": round(random.uniform(10, 35), 1),\n            "humidity": random.randint(30, 90),\n            "condition": random.choice(["Sunny", "Cloudy", "Rainy", "Clear"])\n        },\n        "forecast": [\n            {\n                "date": (datetime.now() + timedelta(days=i)).strftime("%Y-%m-%d"),\n                "high": round(random.uniform(20, 38), 1),\n                "low": round(random.uniform(8, 22), 1),\n                "condition": random.choice(["Sunny", "Cloudy", "Rainy"])\n            }\n            for i in range(5)\n        ]\n    }\n\ncity = "New York"\nweather = simulate_weather_api(city)\nprint(f"Weather in {weather[\'location\'][\'name\']}:")\nprint(f"  Now: {weather[\'current\'][\'temp_c\']}C, {weather[\'current\'][\'condition\']}")\nprint(f"  Humidity: {weather[\'current\'][\'humidity\']}%")\nprint("\\n5-Day Forecast:")\nfor day in weather[\'forecast\']:\n    print(f"  {day[\'date\']}: {day[\'low\']}-{day[\'high\']}C, {day[\'condition\']}")',
        output:
          "Weather in New York:\n  Now: 22.5C, Cloudy\n  Humidity: 65%\n\n5-Day Forecast:\n  2024-01-15: 15-28C, Sunny\n  ...",
      },
      {
        title: "TODO List API Client",
        description: "Use the simulated API class to manage a TODO list.",
        code: 'import json\n\nclass TodoAPI:\n    def __init__(self):\n        self.todos = [\n            {"id": 1, "title": "Learn Python", "done": False},\n            {"id": 2, "title": "Build a project", "done": False}\n        ]\n        self.next_id = 3\n    \n    def list(self):\n        return {"status": 200, "data": self.todos}\n    \n    def create(self, title):\n        todo = {"id": self.next_id, "title": title, "done": False}\n        self.todos.append(todo)\n        self.next_id += 1\n        return {"status": 201, "data": todo}\n    \n    def complete(self, todo_id):\n        for todo in self.todos:\n            if todo[\'id\'] == todo_id:\n                todo[\'done\'] = True\n                return {"status": 200, "data": todo}\n        return {"status": 404, "error": "Not found"}\n    \n    def delete(self, todo_id):\n        for i, todo in enumerate(self.todos):\n            if todo[\'id\'] == todo_id:\n                deleted = self.todos.pop(i)\n                return {"status": 200, "data": deleted}\n        return {"status": 404, "error": "Not found"}\n\napi = TodoAPI()\nprint(api.create("Study APIs"))\nprint(api.complete(1))\nprint(api.list())\nprint(api.delete(3))',
        output:
          "{'status': 201, 'data': {'id': 3, 'title': 'Study APIs', 'done': False}}\n{'status': 200, 'data': {'id': 1, 'title': 'Learn Python', 'done': True}}\n{'status': 200, 'data': [{'id': 1, 'title': 'Learn Python', 'done': True}, {'id': 2, 'title': 'Build a project', 'done': False}, {'id': 3, 'title': 'Study APIs', 'done': False}]}\n{'status': 200, 'data': {'id': 3, 'title': 'Study APIs', 'done': False}}",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a function that fetches simulated user data and returns a list of users who are over 18 and live in a specified city.",
        starterCode:
          'def get_adults_in_city(users_data, city):\n    # Filter users over 18 in the specified city\n    pass\n\n# Simulated data\nusers = {\n    "users": [\n        {"name": "Alice", "age": 25, "city": "NYC"},\n        {"name": "Bob", "age": 17, "city": "NYC"},\n        {"name": "Charlie", "age": 30, "city": "LA"},\n        {"name": "Diana", "age": 16, "city": "NYC"},\n        {"name": "Eve", "age": 22, "city": "LA"}\n    ]\n}\n\nprint(get_adults_in_city(users, "NYC"))\nprint(get_adults_in_city(users, "LA"))',
        expectedOutput:
          "[{'name': 'Alice', 'age': 25, 'city': 'NYC'}]\n[{'name': 'Charlie', 'age': 30, 'city': 'LA'}, {'name': 'Eve', 'age': 22, 'city': 'LA'}]",
        hints: [
          "Loop through users['users']",
          "Check if user['age'] >= 18 and user['city'] == city",
          "Return the filtered list",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Write a function that aggregates data from multiple simulated API endpoints (users, posts, comments) and creates a combined report.",
        starterCode:
          '# Simulated API responses\nusers = {\n    "users": [\n        {"id": 1, "name": "Alice"},\n        {"id": 2, "name": "Bob"}\n    ]\n}\n\nposts = {\n    "posts": [\n        {"id": 1, "user_id": 1, "title": "Post 1", "body": "Hello"},\n        {"id": 2, "user_id": 2, "title": "Post 2", "body": "World"},\n        {"id": 3, "user_id": 1, "title": "Post 3", "body": "Python"}\n    ]\n}\n\ncomments = {\n    "comments": [\n        {"id": 1, "post_id": 1, "text": "Great!"},\n        {"id": 2, "post_id": 1, "text": "Nice"},\n        {"id": 3, "post_id": 2, "text": "Thanks"}\n    ]\n}\n\ndef generate_report(users_data, posts_data, comments_data):\n    # Create a report showing each user, their posts, and comment counts\n    pass\n\nprint(generate_report(users, posts, comments))',
        expectedOutput: "Alice: 2 posts, 2 comments\nBob: 1 post, 1 comment",
        hints: [
          "Create lookup dicts for posts by user_id",
          "Count comments by post_id",
          "Loop through users and aggregate",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a simulated API client with rate limiting (max 5 requests per minute). Track request count and return 429 status when limit exceeded.",
        starterCode:
          'import time\n\nclass RateLimitedAPI:\n    def __init__(self, max_requests=5, window_seconds=60):\n        self.max_requests = max_requests\n        self.window_seconds = window_seconds\n        self.requests = []\n    \n    def _can_make_request(self):\n        # Check if request is allowed\n        pass\n    \n    def get(self, endpoint):\n        if not self._can_make_request():\n            return {"status": 429, "error": "Too many requests"}\n        # Simulate response\n        self.requests.append(time.time())\n        return {"status": 200, "data": {"endpoint": endpoint}}\n\napi = RateLimitedAPI(max_requests=3, window_seconds=10)\nfor i in range(5):\n    print(api.get("/test"))\n    if i < 4:\n        time.sleep(0.5)  # Short delay',
        expectedOutput:
          "{'status': 200, 'data': {'endpoint': '/test'}} (x3)\n{'status': 429, 'error': 'Too many requests'} (x2)",
        hints: [
          "Track request timestamps in a list",
          "Remove timestamps outside the window",
          "Return 429 if len(requests) >= max_requests",
        ],
        difficulty: "medium",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What HTTP method is used to retrieve data from an API?",
        options: ["POST", "GET", "PUT", "DELETE"],
        answer: "GET",
        explanation:
          "GET requests are used to retrieve data from a server. They should not have side effects (idempotent).",
      },
      {
        type: "fill-blank",
        question: "The HTTP status code for 'Not Found' is ____",
        answer: "404",
        explanation:
          "HTTP 404 indicates that the requested resource could not be found on the server.",
      },
      {
        type: "mcq",
        question: "What does the json.dumps() function do?",
        options: [
          "Parses JSON string",
          "Converts Python object to JSON string",
          "Writes JSON to file",
          "Reads JSON from file",
        ],
        answer: "Converts Python object to JSON string",
        explanation:
          "json.dumps() serializes a Python object to a JSON-formatted string. json.dump() writes to a file.",
      },
      {
        type: "code-output",
        question:
          'Given data = \'{"key": "value"}\', what does json.loads(data) return?',
        options: [
          "A JSON string",
          "A Python dictionary",
          "A file object",
          "A list",
        ],
        answer: "A Python dictionary",
        explanation:
          "json.loads() parses a JSON string and returns the corresponding Python object, in this case a dictionary.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this API request simulation?",
        code: "def get_user(api_response, user_id):\n    return api_response['users'][user_id]",
        options: [
          "Missing error handling",
          "Wrong variable name",
          "api_response not defined",
          "Nothing wrong",
        ],
        answer: "Missing error handling",
        explanation:
          "If user_id doesn't exist, it raises IndexError. Should check bounds or use try/except. Also, users might be a dict, not list.",
      },
      {
        type: "fill-blank",
        question:
          "An API endpoint that returns data about a specific user typically uses a path like /users/____",
        answer: "{id}",
        explanation:
          "RESTful APIs use path parameters to identify specific resources, e.g., /users/42 to get user with ID 42.",
      },
      {
        type: "mcq",
        question: "What does HTTP status 201 mean?",
        options: ["OK", "Created", "Accepted", "No Content"],
        answer: "Created",
        explanation:
          "HTTP 201 Created is returned when a POST request successfully creates a new resource.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "import json\ndata = {'name': 'Alice', 'scores': [85, 92, 78]}\nprint(json.dumps(data, indent=2))",
        options: [
          "{'name': 'Alice', 'scores': [85, 92, 78]}",
          "A formatted JSON string with newlines",
          "Error",
          "None",
        ],
        answer: "A formatted JSON string with newlines",
        explanation:
          "json.dumps() with indent=2 produces a human-readable JSON string with 2-space indentation.",
      },
    ],
    funTask: {
      title: "RESTful Library Manager",
      description:
        "Build a complete simulated REST API client for a library management system. Implement endpoints for books (CRUD), members, and borrowing history. Use JSON file storage for persistence.",
      instructions: [
        "Create a LibraryAPI class with JSON file persistence",
        "Implement CRUD for books: GET /books, GET /books/:id, POST /books, PUT /books/:id, DELETE /books/:id",
        "Implement CRUD for members: similar endpoints",
        "Implement POST /borrow (member borrows book) and POST /return (member returns book)",
        "Track borrowing history with timestamps",
        "Search books by title or author (GET /books/search?q=term)",
        "Generate reports: overdue books, most borrowed books, active members",
      ],
      starterCode:
        '# RESTful Library Manager\nimport json\nimport os\nfrom datetime import datetime, timedelta\n\nclass LibraryAPI:\n    def __init__(self, data_dir="library_data"):\n        self.data_dir = data_dir\n        os.makedirs(data_dir, exist_ok=True)\n        self.books_file = os.path.join(data_dir, "books.json")\n        self.members_file = os.path.join(data_dir, "members.json")\n        self.transactions_file = os.path.join(data_dir, "transactions.json")\n        self._init_data()\n    \n    def _init_data(self):\n        if not os.path.exists(self.books_file):\n            self._save(self.books_file, [])\n        if not os.path.exists(self.members_file):\n            self._save(self.members_file, [])\n        if not os.path.exists(self.transactions_file):\n            self._save(self.transactions_file, [])\n    \n    def _load(self, filename):\n        with open(filename, "r") as f:\n            return json.load(f)\n    \n    def _save(self, filename, data):\n        with open(filename, "w") as f:\n            json.dump(data, f, indent=2)\n    \n    def _next_id(self, filename):\n        items = self._load(filename)\n        return max([item["id"] for item in items], default=0) + 1\n    \n    # Book operations\n    def get_books(self):\n        return {"status": 200, "data": self._load(self.books_file)}\n    \n    def get_book(self, book_id):\n        books = self._load(self.books_file)\n        for book in books:\n            if book["id"] == book_id:\n                return {"status": 200, "data": book}\n        return {"status": 404, "error": "Book not found"}\n    \n    def create_book(self, title, author, isbn):\n        # Your code here\n        pass\n    \n    def update_book(self, book_id, **updates):\n        # Your code here\n        pass\n    \n    def delete_book(self, book_id):\n        # Your code here\n        pass\n    \n    def search_books(self, query):\n        # Search by title or author\n        pass\n    \n    # Member operations\n    def create_member(self, name, email):\n        # Your code here\n        pass\n    \n    # Borrow/Return operations\n    def borrow_book(self, member_id, book_id):\n        # Check if book is available, create transaction\n        pass\n    \n    def return_book(self, transaction_id):\n        # Mark transaction as returned\n        pass\n    \n    def get_overdue_books(self):\n        # Books not returned after 14 days\n        pass\n\n# Test the API\napi = LibraryAPI()\nprint(api.create_book("1984", "George Orwell", "978-0451524935"))\nprint(api.create_book("To Kill a Mockingbird", "Harper Lee", "978-0061120084"))\nprint(api.get_books())\nprint(api.search_books("1984"))\n',
      expectedBehavior:
        "The library API provides a full RESTful interface with JSON persistence, supporting book/member CRUD, borrowing system, and search/report features.",
      hint: "Use JSON files for persistence. Borrow transactions should have member_id, book_id, borrow_date, return_date (None if not returned). Overdue = return_date is None and (now - borrow_date) > 14 days.",
    },
    xpReward: 160,
  },
  {
    id: "algorithmic-thinking",
    index: 21,
    title: "Algorithmic Thinking",
    theory: [
      {
        title: "Sorting Algorithms",
        content:
          "Sorting arranges data in a specific order. Python's built-in sort (Timsort) is efficient, but understanding sorting algorithms teaches algorithmic thinking.\\n\\nBubble Sort: repeatedly steps through the list, compares adjacent elements, and swaps them if they're in the wrong order. O(n²) time. Simple but inefficient for large data.\\n\\nSelection Sort: finds the minimum element and moves it to the front. O(n²) time.\\n\\nInsertion Sort: builds the sorted list one item at a time by inserting each element into its correct position. O(n²) but efficient for nearly-sorted data.\\n\\nMerge Sort: divide-and-conquer. Splits list in half, sorts each half recursively, then merges. O(n log n) time, O(n) space.\\n\\nQuick Sort: picks a pivot, partitions around it, recursively sorts partitions. Average O(n log n), worst O(n²).",
        codeExample:
          '# Bubble Sort\ndef bubble_sort(lst):\n    arr = lst.copy()\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:  # Early exit if already sorted\n            break\n    return arr\n\n# Selection Sort\ndef selection_sort(lst):\n    arr = lst.copy()\n    for i in range(len(arr)):\n        min_idx = i\n        for j in range(i + 1, len(arr)):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr\n\n# Merge Sort\ndef merge_sort(lst):\n    if len(lst) <= 1:\n        return lst\n    mid = len(lst) // 2\n    left = merge_sort(lst[:mid])\n    right = merge_sort(lst[mid:])\n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\n# Test\ndata = [64, 34, 25, 12, 22, 11, 90]\nprint(f"Bubble: {bubble_sort(data)}")\nprint(f"Selection: {selection_sort(data)}")\nprint(f"Merge: {merge_sort(data)}")\nprint(f"Built-in: {sorted(data)}")',
      },
      {
        title: "Searching Algorithms",
        content:
          "Searching finds the position of a target value in a collection. Two fundamental approaches: linear and binary.\\n\\nLinear Search: check each element sequentially until found. O(n) time. Works on any data (sorted or unsorted). Simple but slow for large datasets.\\n\\nBinary Search: works on sorted arrays by repeatedly dividing the search interval in half. Compare target with middle element: if equal, found; if less, search left half; if greater, search right half. O(log n) time. Much faster than linear for large datasets.\\n\\nBoth can be implemented iteratively or recursively. Binary search requires sorted input.",
        codeExample:
          '# Linear Search\ndef linear_search(arr, target):\n    for i, val in enumerate(arr):\n        if val == target:\n            return i\n    return -1\n\n# Binary Search (iterative)\ndef binary_search_iterative(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\n# Binary Search (recursive)\ndef binary_search_recursive(arr, target, low, high):\n    if low > high:\n        return -1\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        return mid\n    elif arr[mid] < target:\n        return binary_search_recursive(arr, target, mid + 1, high)\n    else:\n        return binary_search_recursive(arr, target, low, mid - 1)\n\n# Test\nsorted_data = [11, 12, 22, 25, 34, 64, 90]\nunsorted_data = [64, 34, 25, 12, 22, 11, 90]\n\nprint(f"Linear search 25: {linear_search(unsorted_data, 25)}")\nprint(f"Binary search 25: {binary_search_iterative(sorted_data, 25)}")\nprint(f"Binary recursive 90: {binary_search_recursive(sorted_data, 90, 0, len(sorted_data)-1)}")\nprint(f"Linear search 99: {linear_search(unsorted_data, 99)}")\nprint(f"Binary search 99: {binary_search_iterative(sorted_data, 99)}")',
      },
      {
        title: "Time & Space Complexity",
        content:
          "Big O notation describes how algorithm performance scales with input size (n).\\n\\nCommon complexities (fastest to slowest):\\n- O(1): Constant time (array access)\\n- O(log n): Logarithmic (binary search)\\n- O(n): Linear (linear search, simple loop)\\n- O(n log n): Linearithmic (merge sort, quick sort average)\\n- O(n²): Quadratic (bubble sort, nested loops)\\n- O(2^n): Exponential (recursive Fibonacci without memoization)\\n- O(n!): Factorial (traveling salesman brute force)\\n\\nSpace complexity measures memory usage. In-place algorithms use O(1) extra space.\\n\\nTrade-offs: time vs space (e.g., memoization uses space for speed). Measure with timeit module for practical performance.",
        codeExample:
          'import time\n\n# O(1) - Constant\ndef get_first(arr):\n    return arr[0] if arr else None\n\n# O(n) - Linear\ndef sum_all(arr):\n    total = 0\n    for x in arr:\n        total += x\n    return total\n\n# O(n²) - Quadratic\ndef has_duplicates(arr):\n    for i in range(len(arr)):\n        for j in range(i + 1, len(arr)):\n            if arr[i] == arr[j]:\n                return True\n    return False\n\n# Measuring performance\ndef measure_time(func, *args):\n    start = time.perf_counter()\n    result = func(*args)\n    elapsed = time.perf_counter() - start\n    return result, elapsed\n\n# Test with large list\nlarge = list(range(10000))\n\n# O(n) sum\nresult, elapsed = measure_time(sum_all, large)\nprint(f"Sum of {len(large)} items: {result} (took {elapsed:.6f}s)")\n\n# O(1) access\nresult, elapsed = measure_time(get_first, large)\nprint(f"First item: {result} (took {elapsed:.6f}s)")\n\n# Comparing sort algorithms\nfrom random import shuffle\ndata = list(range(1000))\nshuffle(data)\n\n# Built-in sort (O(n log n))\n_, t1 = measure_time(lambda: sorted(data))\nprint(f"Built-in sort: {t1:.6f}s")\n\n# Bubble sort (O(n²)) - only with small data\nsmall_data = list(range(100))\nshuffle(small_data)\n_, t3 = measure_time(bubble_sort, small_data)\nprint(f"Bubble sort 100 items: {t3:.6f}s")',
      },
    ],
    examples: [
      {
        title: "Binary Search in Action",
        description: "Binary search vs linear search performance comparison.",
        code: 'import time\nimport random\n\ndef benchmark_searches():\n    data = sorted(random.sample(range(100000), 50000))\n    targets = random.sample(data, 100) + [-1] * 10\n    \n    # Linear search\n    start = time.perf_counter()\n    for t in targets:\n        linear_search(data, t)\n    linear_time = time.perf_counter() - start\n    \n    # Binary search\n    start = time.perf_counter()\n    for t in targets:\n        binary_search_iterative(data, t)\n    binary_time = time.perf_counter() - start\n    \n    print(f"Linear search 110 targets: {linear_time:.4f}s")\n    print(f"Binary search 110 targets: {binary_time:.4f}s")\n    print(f"Binary is {linear_time/binary_time:.0f}x faster!")\n\nbenchmark_searches()\n\n# Guessing game illustration\ndef guess_number(n):\n    low, high = 1, n\n    attempts = 0\n    while low <= high:\n        attempts += 1\n        mid = (low + high) // 2\n        print(f"Guess {mid}?")\n        response = input("Too high (h), too low (l), or correct (c)? ")\n        if response == \'c\':\n            return mid, attempts\n        elif response == \'h\':\n            high = mid - 1\n        else:\n            low = mid + 1\n    return None, attempts\n\n# print(f"Found in {guess_number(100)[1]} attempts")',
        output:
          "Linear search 110 targets: 0.4521s\nBinary search 110 targets: 0.0005s\nBinary is 900x faster!",
      },
      {
        title: "Merge Sort Visualization",
        description: "Step-by-step demonstration of merge sort.",
        code: 'def merge_sort_detailed(lst, depth=0):\n    indent = "  " * depth\n    print(f"{indent}merge_sort({lst})")\n    \n    if len(lst) <= 1:\n        print(f"{indent}Return {lst}")\n        return lst\n    \n    mid = len(lst) // 2\n    left = merge_sort_detailed(lst[:mid], depth + 1)\n    right = merge_sort_detailed(lst[mid:], depth + 1)\n    result = merge(left, right)\n    print(f"{indent}Merged: {result}")\n    return result\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nprint("Merge Sort Steps:")\nmerge_sort_detailed([38, 27, 43, 3, 9, 82, 10])',
        output:
          "Merge Sort Steps:\nmerge_sort([38, 27, 43, 3, 9, 82, 10])\n  merge_sort([38, 27, 43, 3])\n  ...\n  Merged: [3, 9, 10, 27, 38, 43, 82]",
      },
      {
        title: "Finding Duplicates",
        description: "Compare different approaches to finding duplicates.",
        code: 'import time\n\ndef find_duplicates_brute_force(arr):\n    # O(n²)\n    dups = set()\n    for i in range(len(arr)):\n        for j in range(i + 1, len(arr)):\n            if arr[i] == arr[j]:\n                dups.add(arr[i])\n    return list(dups)\n\ndef find_duplicates_set(arr):\n    # O(n) with extra space\n    seen = set()\n    dups = set()\n    for x in arr:\n        if x in seen:\n            dups.add(x)\n        else:\n            seen.add(x)\n    return list(dups)\n\ndef find_duplicates_sort(arr):\n    # O(n log n) with less space\n    sorted_arr = sorted(arr)\n    dups = set()\n    for i in range(len(sorted_arr) - 1):\n        if sorted_arr[i] == sorted_arr[i + 1]:\n            dups.add(sorted_arr[i])\n    return list(dups)\n\n# Test with 1000 items (500 duplicates)\nimport random\ndata = random.choices(range(500), k=1000)\n\nfor name, func in [("Brute Force", find_duplicates_brute_force),\n                    ("Set Method", find_duplicates_set),\n                    ("Sort Method", find_duplicates_sort)]:\n    start = time.perf_counter()\n    result = func(data)\n    elapsed = time.perf_counter() - start\n    print(f"{name:15s}: {len(result)} dups, {elapsed:.4f}s")',
        output:
          "Brute Force    : 498 dups, 0.1234s\nSet Method     : 498 dups, 0.0004s\nSort Method    : 498 dups, 0.0021s",
      },
    ],
    challenges: [
      {
        prompt:
          "Implement binary search on a sorted list. Return the index of the target or -1 if not found.",
        starterCode:
          "def binary_search(arr, target):\n    # Implement binary search\n    pass\n\n# Test\narr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72]\nprint(binary_search(arr, 23))  # Should be 5\nprint(binary_search(arr, 5))   # Should be 1\nprint(binary_search(arr, 99))  # Should be -1",
        expectedOutput: "5\n1\n-1",
        hints: [
          "Set low=0, high=len(arr)-1",
          "While low <= high, calculate mid",
          "If arr[mid] == target return mid",
          "If target < arr[mid], search left half, else search right half",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement the two-sum problem: given a list of numbers and a target, find two numbers that add up to the target. Return their indices.",
        starterCode:
          "def two_sum(nums, target):\n    # Find two numbers that sum to target\n    pass\n\nprint(two_sum([2, 7, 11, 15], 9))\nprint(two_sum([3, 2, 4], 6))\nprint(two_sum([3, 3], 6))",
        expectedOutput: "[0, 1]\n[1, 2]\n[0, 1]",
        hints: [
          "Use a dictionary to store complements",
          "For each number, check if target - num is in dict",
          "If yes, return [dict[complement], current_index]",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement the Sieve of Eratosthenes algorithm to find all prime numbers up to N.",
        starterCode:
          "def sieve_of_eratosthenes(n):\n    # Find all primes up to n\n    pass\n\nprint(sieve_of_eratosthenes(30))\nprint(sieve_of_eratosthenes(50))",
        expectedOutput:
          "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]\n[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]",
        hints: [
          "Create boolean array of size n+1, all True",
          "Mark 0 and 1 as False",
          "For each number from 2 to sqrt(n), if prime, mark its multiples as False",
          "Return indices where value is True",
        ],
        difficulty: "hard",
      },
      {
        prompt:
          "Write a function to check if two strings are anagrams (contain the same characters with the same frequencies).",
        starterCode:
          'def are_anagrams(s1, s2):\n    # Check if strings are anagrams\n    pass\n\nprint(are_anagrams("listen", "silent"))\nprint(are_anagrams("hello", "world"))\nprint(are_anagrams("", ""))\nprint(are_anagrams("aabbcc", "abcabc"))',
        expectedOutput: "True\nFalse\nTrue\nTrue",
        hints: [
          "Remove spaces and convert to lowercase",
          "Sorted strings should be equal",
          "Or use Counter from collections to compare character frequencies",
        ],
        difficulty: "easy",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What is the time complexity of binary search?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: "O(log n)",
        explanation:
          "Binary search halves the search space each iteration, giving O(log n) time complexity. It requires sorted input.",
      },
      {
        type: "fill-blank",
        question: "Bubble sort has a time complexity of O(____)",
        answer: "n²",
        explanation:
          "Bubble sort uses nested loops to compare and swap adjacent elements, resulting in O(n²) time complexity.",
      },
      {
        type: "mcq",
        question: "Which sorting algorithm uses divide-and-conquer?",
        options: [
          "Bubble sort",
          "Selection sort",
          "Merge sort",
          "Insertion sort",
        ],
        answer: "Merge sort",
        explanation:
          "Merge sort divides the array into halves, sorts each recursively, then merges the sorted halves.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def search(arr, target):\n    for i, v in enumerate(arr):\n        if v == target:\n            return i\n    return -1\n\nprint(search([5, 3, 8, 1, 9], 8))",
        options: ["8", "2", "3", "-1"],
        answer: "2",
        explanation:
          "Linear search finds 8 at index 2 (0-indexed: 5@0, 3@1, 8@2). It returns 2.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this binary search?",
        code: "def binary_search(arr, target):\n    low, high = 0, len(arr)\n    while low < high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid\n        else:\n            high = mid",
        options: [
          "Wrong loop condition and mid updates",
          "Should use recursion",
          "Missing return -1",
          "Both A and C",
        ],
        answer: "Both A and C",
        explanation:
          "Several issues: high should be len(arr)-1, condition should be low <= high, low should be mid+1, high should be mid-1, and missing return -1.",
      },
      {
        type: "fill-blank",
        question:
          "An algorithm with O(n²) complexity is generally ____ for large inputs.",
        answer: "inefficient",
        explanation:
          "O(n²) algorithms become very slow for large inputs. For n=1000000, an O(n²) algorithm does 10¹² operations.",
      },
      {
        type: "mcq",
        question:
          "What is the best-case time complexity of bubble sort with the early exit optimization?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: "O(n)",
        explanation:
          "With the swapped flag optimization, bubble sort runs in O(n) when the array is already sorted (one pass, no swaps).",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "def mystery(n):\n    total = 0\n    for i in range(n):\n        for j in range(i):\n            total += 1\n    return total\n\nprint(mystery(5))",
        options: ["5", "10", "15", "25"],
        answer: "10",
        explanation:
          "The inner loop runs 0+1+2+3+4 = 10 times. Sum of first n-1 integers = n*(n-1)/2 = 5*4/2 = 10.",
      },
    ],
    funTask: {
      title: "Maze Solver",
      description:
        "Implement a maze solver using BFS (Breadth-First Search) algorithm. The maze is a 2D grid where 0=path, 1=wall, S=start, E=end. Find the shortest path from S to E.",
      instructions: [
        "Represent the maze as a list of strings with ' ' (space) for path, '#' for wall, 'S' for start, 'E' for exit",
        "Implement BFS using a queue (collections.deque)",
        "Track visited positions to avoid loops",
        "Store the path by recording parent positions",
        "Print the maze with the solution path marked with '.'",
        "If no path exists, print 'No solution found'",
        "Bonus: also implement DFS (Depth-First Search) and compare",
      ],
      starterCode:
        '# Maze Solver\nfrom collections import deque\n\n# Maze: # = wall, space = path, S = start, E = exit\nmaze = [\n    "###########",\n    "#S        #",\n    "### ### ###",\n    "#   #   # #",\n    "# # # ### #",\n    "#   #   # #",\n    "##### ### #",\n    "#     #   #",\n    "# ### # ###",\n    "#   #    E#",\n    "###########"\n]\n\ndef print_maze(maze, path=None):\n    for i, row in enumerate(maze):\n        for j, ch in enumerate(row):\n            if path and (i, j) in path:\n                print(".", end="")\n            else:\n                print(ch, end="")\n        print()\n\ndef find_position(maze, char):\n    for i, row in enumerate(maze):\n        for j, ch in enumerate(row):\n            if ch == char:\n                return (i, j)\n    return None\n\ndef get_neighbors(pos, maze):\n    # Return valid neighboring positions (up, down, left, right)\n    rows, cols = len(maze), len(maze[0])\n    r, c = pos\n    neighbors = []\n    for dr, dc in [(-1,0), (1,0), (0,-1), (0,1)]:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] != "#":\n            neighbors.append((nr, nc))\n    return neighbors\n\ndef solve_maze_bfs(maze):\n    start = find_position(maze, "S")\n    end = find_position(maze, "E")\n    if not start or not end:\n        return None\n    \n    # BFS\n    queue = deque([start])\n    visited = {start}\n    parent = {start: None}\n    \n    while queue:\n        current = queue.popleft()\n        if current == end:\n            # Reconstruct path\n            path = []\n            while current:\n                path.append(current)\n                current = parent[current]\n            path.reverse()\n            return path\n        \n        for neighbor in get_neighbors(current, maze):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                parent[neighbor] = current\n                queue.append(neighbor)\n    \n    return None  # No path found\n\n# Solve and display\npath = solve_maze_bfs(maze)\nif path:\n    print(f"Path found with {len(path)} steps!")\n    print_maze(maze, set(path))\nelse:\n    print("No solution found")',
      expectedBehavior:
        "The maze solver finds the shortest path from S to E using BFS, marks it with dots, and displays the solved maze.",
      hint: "Use deque for efficient queue operations. Track parent positions to reconstruct the path. Mark visited to avoid revisiting cells. BFS guarantees shortest path in an unweighted grid.",
    },
    xpReward: 170,
  },
  {
    id: "data-structures",
    index: 22,
    title: "Data Structures",
    theory: [
      {
        title: "Stacks (LIFO)",
        content:
          "A stack is a Last-In-First-Out (LIFO) data structure. Elements are added (pushed) and removed (popped) from the top. Like a stack of plates.\\n\\nPython lists make excellent stacks: append() for push, pop() for pop. Both are O(1) operations.\\n\\nStacks are used for: undo/redo operations, expression evaluation, syntax parsing, backtracking algorithms (like maze solving DFS), call stack management.\\n\\nCommon stack problems: balanced parentheses, reverse polish notation, browser history (back button).",
        codeExample:
          "# Stack using list\nstack = []\n\n# Push\nstack.append(1)\nstack.append(2)\nstack.append(3)\nprint(f\"Stack: {stack}\")\n\n# Pop\nprint(f\"Pop: {stack.pop()}\")  # 3\nprint(f\"Pop: {stack.pop()}\")  # 2\nprint(f\"Stack after pops: {stack}\")\n\n# Peek (top element without removing)\nstack.append(5)\nprint(f\"Peek: {stack[-1]}\")  # 5\n\n# Check if empty\nprint(f\"Is empty: {len(stack) == 0}\")\n\n# Balanced parentheses using stack\ndef is_balanced(expression):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for char in expression:\n        if char in '([{':\n            stack.append(char)\n        elif char in ')]}':\n            if not stack or stack.pop() != pairs[char]:\n                return False\n    return len(stack) == 0\n\nprint(f\"(a+b) balanced: {is_balanced('(a+b)')}\")\nprint(f\"([)] balanced: {is_balanced('([)]')}\")",
      },
      {
        title: "Queues (FIFO)",
        content:
          "A queue is a First-In-First-Out (FIFO) data structure. Elements are added at the rear and removed from the front. Like a line of people.\\n\\nUsing collections.deque for queues is preferred over lists because deques have O(1) append and popleft, while lists have O(n) pop(0).\\n\\nQueues are used for: BFS traversal, task scheduling, print spooling, message queues, request processing.\\n\\nPriority queues (heapq) process elements by priority, not insertion order. \\n\\nDouble-ended queues (deque) support O(1) operations at both ends.",
        codeExample:
          'from collections import deque\n\n# Queue using deque\nqueue = deque()\n\n# Enqueue (add to right)\nqueue.append("Alice")\nqueue.append("Bob")\nqueue.append("Charlie")\nprint(f"Queue: {queue}")\n\n# Dequeue (remove from left)\nprint(f"Served: {queue.popleft()}")  # Alice\nprint(f"Served: {queue.popleft()}")  # Bob\nprint(f"Queue after: {queue}")\n\n# Peek front\nqueue.append("Diana")\nprint(f"Next to serve: {queue[0]}")\n\n# Using deque as a double-ended queue\ndq = deque()\ndq.append(1)      # Add to right\ndq.appendleft(2)   # Add to left\ndq.append(3)\nprint(f"Deque: {dq}")\nprint(f"Pop right: {dq.pop()}")\nprint(f"Pop left: {dq.popleft()}")\n\n# Priority queue\nimport heapq\ntasks = []\nheapq.heappush(tasks, (3, "Low priority"))\nheapq.heappush(tasks, (1, "High priority"))\nheapq.heappush(tasks, (2, "Medium priority"))\nwhile tasks:\n    priority, task = heapq.heappop(tasks)\n    print(f"Task: {task} (priority {priority})")',
      },
      {
        title: "Linked Lists",
        content:
          "A linked list stores elements in nodes where each node points to the next node. Unlike arrays, elements are not stored contiguously.\\n\\nSingly linked list: each node has data and a next pointer.\\n\\nDoubly linked list: nodes also have a prev pointer for backward traversal.\\n\\nLinked lists have O(1) insertion/deletion at known positions but O(n) access by index. They're useful when you frequently insert/delete elements.\\n\\nPython doesn't have a built-in linked list (though deque is implemented as a doubly-linked list). Building one manually teaches pointer management.",
        codeExample:
          '# Singly Linked List Node\nclass Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n    \n    def append(self, data):\n        if not self.head:\n            self.head = Node(data)\n            return\n        current = self.head\n        while current.next:\n            current = current.next\n        current.next = Node(data)\n    \n    def prepend(self, data):\n        new_node = Node(data)\n        new_node.next = self.head\n        self.head = new_node\n    \n    def delete(self, data):\n        if not self.head:\n            return\n        if self.head.data == data:\n            self.head = self.head.next\n            return\n        current = self.head\n        while current.next:\n            if current.next.data == data:\n                current.next = current.next.next\n                return\n            current = current.next\n    \n    def display(self):\n        elements = []\n        current = self.head\n        while current:\n            elements.append(str(current.data))\n            current = current.next\n        return " -> ".join(elements)\n    \n    def reverse(self):\n        prev = None\n        current = self.head\n        while current:\n            next_temp = current.next\n            current.next = prev\n            prev = current\n            current = next_temp\n        self.head = prev\n\n# Usage\nll = LinkedList()\nll.append(1)\nll.append(2)\nll.append(3)\nll.prepend(0)\nprint(f"List: {ll.display()}")\nll.reverse()\nprint(f"Reversed: {ll.display()}")\nll.delete(2)\nprint(f"After delete 2: {ll.display()}")',
      },
    ],
    examples: [
      {
        title: "Browser History (Stack)",
        description:
          "Simulate browser back/forward navigation using two stacks.",
        code: 'class BrowserHistory:\n    def __init__(self):\n        self.back_stack = []\n        self.forward_stack = []\n        self.current = None\n    \n    def visit(self, url):\n        if self.current:\n            self.back_stack.append(self.current)\n        self.current = url\n        self.forward_stack.clear()  # Clear forward history\n        return f"Visited: {url}"\n    \n    def back(self):\n        if not self.back_stack:\n            return "Can\'t go back"\n        self.forward_stack.append(self.current)\n        self.current = self.back_stack.pop()\n        return f"Went back to: {self.current}"\n    \n    def forward(self):\n        if not self.forward_stack:\n            return "Can\'t go forward"\n        self.back_stack.append(self.current)\n        self.current = self.forward_stack.pop()\n        return f"Went forward to: {self.current}"\n\nbrowser = BrowserHistory()\nprint(browser.visit("google.com"))\nprint(browser.visit("github.com"))\nprint(browser.visit("python.org"))\nprint(browser.back())\nprint(browser.back())\nprint(browser.forward())\nprint(browser.visit("stackoverflow.com"))',
        output:
          "Visited: google.com\nVisited: github.com\nVisited: python.org\nWent back to: github.com\nWent back to: google.com\nWent forward to: github.com\nVisited: stackoverflow.com",
      },
      {
        title: "Task Scheduler (Queue)",
        description: "Manage tasks with a priority queue.",
        code: 'import heapq\nfrom datetime import datetime\n\nclass TaskScheduler:\n    def __init__(self):\n        self.task_queue = []\n        self.counter = 0\n    \n    def add_task(self, description, priority=5):\n        self.counter += 1\n        # Priority: lower number = higher priority\n        heapq.heappush(self.task_queue, (priority, self.counter, description, datetime.now()))\n        return f"Added: {description} (priority {priority})"\n    \n    def get_next_task(self):\n        if not self.task_queue:\n            return "No tasks pending"\n        priority, _, description, added = heapq.heappop(self.task_queue)\n        return f"Processing: {description} (priority {priority}, added {added.strftime(\'%H:%M:%S\')})"\n    \n    def view_queue(self):\n        if not self.task_queue:\n            return "Queue is empty"\n        result = "Task queue:\\n"\n        for priority, _, desc, _ in sorted(self.task_queue):\n            result += f"  [{priority}] {desc}\\n"\n        return result.strip()\n\nscheduler = TaskScheduler()\nprint(scheduler.add_task("Fix login bug", 1))\nprint(scheduler.add_task("Update docs", 3))\nprint(scheduler.add_task("Add new feature", 2))\nprint(scheduler.add_task("Code review", 5))\nprint()\nprint(scheduler.view_queue())\nprint()\nprint(scheduler.get_next_task())\nprint(scheduler.get_next_task())\nprint(scheduler.get_next_task())',
        output:
          "Added: Fix login bug (priority 1)\n...\nTask queue:\n  [1] Fix login bug\n  [2] Add new feature\n  [3] Update docs\n  [5] Code review\n\nProcessing: Fix login bug (priority 1)\nProcessing: Add new feature (priority 2)\nProcessing: Update docs (priority 3)",
      },
      {
        title: "Linked List: Music Player",
        description:
          "Create a circular linked list for a music player playlist.",
        code: 'class Song:\n    def __init__(self, title, artist):\n        self.title = title\n        self.artist = artist\n        self.next = None\n    \n    def __str__(self):\n        return f"{self.title} - {self.artist}"\n\nclass Playlist:\n    def __init__(self):\n        self.current = None\n    \n    def add_song(self, title, artist):\n        new_song = Song(title, artist)\n        if not self.current:\n            self.current = new_song\n            self.current.next = self.current  # Circular\n        else:\n            new_song.next = self.current.next\n            self.current.next = new_song\n    \n    def next(self):\n        if self.current:\n            self.current = self.current.next\n            return str(self.current)\n        return "Playlist empty"\n    \n    def remove_current(self):\n        if not self.current:\n            return\n        if self.current.next == self.current:\n            self.current = None\n            return\n        # Find the node before current\n        temp = self.current\n        while temp.next != self.current:\n            temp = temp.next\n        temp.next = self.current.next\n        self.current = self.current.next\n\nplaylist = Playlist()\nplaylist.add_song("Bohemian Rhapsody", "Queen")\nplaylist.add_song("Stairway to Heaven", "Led Zeppelin")\nplaylist.add_song("Hotel California", "Eagles")\n\nprint("Current:", playlist.current)\nprint("Next:", playlist.next())\nprint("Next:", playlist.next())\nprint("Next:", playlist.next())\nprint("Next:", playlist.next())  # Wraps around',
        output:
          "Current: Hotel California - Eagles\nNext: Bohemian Rhapsody - Queen\nNext: Stairway to Heaven - Led Zeppelin\nNext: Hotel California - Eagles\nNext: Bohemian Rhapsody - Queen",
      },
    ],
    challenges: [
      {
        prompt:
          "Implement a stack with push, pop, peek, and is_empty methods. Use it to reverse a string.",
        starterCode:
          'class Stack:\n    def __init__(self):\n        self.items = []\n    \n    def push(self, item):\n        self.items.append(item)\n    \n    def pop(self):\n        if not self.is_empty():\n            return self.items.pop()\n        return None\n    \n    def peek(self):\n        if not self.is_empty():\n            return self.items[-1]\n        return None\n    \n    def is_empty(self):\n        return len(self.items) == 0\n\n# Use the stack to reverse a string\ndef reverse_string(s):\n    stack = Stack()\n    # Push all characters onto stack\n    # Pop all characters to get reversed order\n    pass\n\nprint(reverse_string("hello"))\nprint(reverse_string("Python"))',
        expectedOutput: "olleh\nnohtyP",
        hints: [
          "Push each character of s onto stack",
          "Pop from stack and build result string",
          "Stack is LIFO so popping reverses order",
        ],
        difficulty: "easy",
      },
      {
        prompt:
          "Implement a queue using two stacks (simulate FIFO with two LIFO structures).",
        starterCode:
          "class QueueWithTwoStacks:\n    def __init__(self):\n        self.stack_in = []\n        self.stack_out = []\n    \n    def enqueue(self, item):\n        # Add to in-stack\n        pass\n    \n    def dequeue(self):\n        # If out-stack is empty, transfer all from in-stack\n        # Then pop from out-stack\n        pass\n    \n    def peek(self):\n        # Similar to dequeue but don't remove\n        pass\n    \n    def is_empty(self):\n        return len(self.stack_in) == 0 and len(self.stack_out) == 0\n\nq = QueueWithTwoStacks()\nq.enqueue(1)\nq.enqueue(2)\nq.enqueue(3)\nprint(q.dequeue())  # 1\nprint(q.dequeue())  # 2\nq.enqueue(4)\nprint(q.dequeue())  # 3\nprint(q.dequeue())  # 4",
        expectedOutput: "1\n2\n3\n4",
        hints: [
          "enqueue pushes to stack_in",
          "dequeue checks stack_out; if empty, transfer all from stack_in to stack_out (reversing order)",
          "Pop from stack_out to dequeue",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement a function that detects if a linked list has a cycle (a node that points back to a previous node).",
        starterCode:
          "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\ndef has_cycle(head):\n    # Floyd's cycle detection (tortoise and hare)\n    pass\n\n# Create a list with no cycle\nn1 = Node(1)\nn2 = Node(2)\nn3 = Node(3)\nn4 = Node(4)\nn1.next = n2; n2.next = n3; n3.next = n4\nprint(has_cycle(n1))  # False\n\n# Create a list with a cycle\nn1 = Node(1)\nn2 = Node(2)\nn3 = Node(3)\nn4 = Node(4)\nn1.next = n2; n2.next = n3; n3.next = n4; n4.next = n2  # Cycle!\nprint(has_cycle(n1))  # True",
        expectedOutput: "False\nTrue",
        hints: [
          "Use Floyd's algorithm: slow pointer moves 1 step, fast moves 2 steps",
          "If they meet, there's a cycle",
          "If fast reaches None, no cycle",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question: "What does LIFO stand for?",
        options: [
          "Last In First Out",
          "Least In First Out",
          "Last In Fast Out",
          "Linear First Order",
        ],
        answer: "Last In First Out",
        explanation:
          "LIFO means the last element inserted is the first one to be removed. This is the defining characteristic of a stack.",
      },
      {
        type: "fill-blank",
        question:
          "The data structure where elements are added at the rear and removed from the front is a ____",
        answer: "queue",
        explanation:
          "A queue follows FIFO (First-In-First-Out): elements are added at the back and removed from the front.",
      },
      {
        type: "mcq",
        question: "Which Python collection is best for implementing a queue?",
        options: ["list", "dict", "collections.deque", "set"],
        answer: "collections.deque",
        explanation:
          "deque provides O(1) operations for both ends, while list.pop(0) is O(n). deque is optimized for queue operations.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "stack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nprint(stack.pop())\nprint(stack.pop())",
        options: ["1 2", "3 2", "3 1", "2 3"],
        answer: "3 2",
        explanation:
          "Stack is LIFO. Items pushed in order 1, 2, 3. First pop returns 3, second pop returns 2.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this queue implementation?",
        code: "queue = []\nqueue.append(1)\nqueue.append(2)\nprint(queue.pop(0))\nprint(queue.pop(0))",
        options: [
          "pop(0) is O(n) and inefficient",
          "append doesn't work on lists",
          "Should use pop() instead",
          "Nothing wrong",
        ],
        answer: "pop(0) is O(n) and inefficient",
        explanation:
          "While this works functionally, list.pop(0) is O(n) because all elements must be shifted. deque.popleft() is O(1).",
      },
      {
        type: "fill-blank",
        question:
          "In a linked list, each node contains data and a ____ to the next node.",
        answer: "pointer",
        explanation:
          "Each node in a singly linked list contains data and a pointer (reference) to the next node in the sequence.",
      },
      {
        type: "mcq",
        question:
          "What is the time complexity of accessing an element by index in a linked list?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation:
          "Linked lists don't support direct indexing. You must traverse from the head to find the element, taking O(n) time.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "from collections import deque\nd = deque([1, 2, 3])\nd.appendleft(0)\nd.append(4)\nprint(d.popleft())\nprint(d.pop())",
        options: ["1 4", "0 4", "1 3", "0 3"],
        answer: "0 4",
        explanation:
          "appendleft(0) adds 0 to the left: [0, 1, 2, 3]. append(4) adds 4 to right: [0, 1, 2, 3, 4]. popleft returns 0, pop returns 4.",
      },
    ],
    funTask: {
      title: "Expression Evaluator with Stacks",
      description:
        "Build an infix expression evaluator that converts infix notation (like 3 + 4 * 2) to postfix (Reverse Polish Notation) using the Shunting Yard algorithm, then evaluates the postfix expression using a stack.",
      instructions: [
        "Implement Shunting Yard algorithm to convert infix to postfix using operator precedence",
        "Operator precedence: ^ (highest), */ (medium), +- (lowest)",
        "Implement postfix evaluation using a stack",
        "Support parentheses for grouping",
        "Handle multi-digit numbers and decimal numbers",
        "Handle basic error cases (mismatched parentheses, invalid operators)",
        "Provide an interactive expression evaluator",
      ],
      starterCode:
        '# Expression Evaluator\nimport re\n\ndef infix_to_postfix(expression):\n    """Convert infix to postfix using Shunting Yard."""\n    precedence = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}\n    associativity = {"+": "L", "-": "L", "*": "L", "/": "L", "^": "R"}\n    \n    output = []\n    operators = []\n    tokens = re.findall(r"\\d+\\.?\\d*|[()+\\-*/^]", expression)\n    \n    for token in tokens:\n        if token.isdigit() or "." in token:\n            output.append(token)\n        elif token == "(":\n            operators.append(token)\n        elif token == ")":\n            while operators and operators[-1] != "(":\n                output.append(operators.pop())\n            operators.pop()  # Remove "("\n        else:  # Operator\n            while (operators and operators[-1] != "(" and\n                   (precedence[operators[-1]] > precedence[token] or\n                    (precedence[operators[-1]] == precedence[token] and associativity[token] == "L"))):\n                output.append(operators.pop())\n            operators.append(token)\n    \n    while operators:\n        output.append(operators.pop())\n    \n    return output\n\ndef evaluate_postfix(postfix):\n    """Evaluate a postfix expression using a stack."""\n    stack = []\n    for token in postfix:\n        if token.replace(".", "").isdigit():\n            stack.append(float(token))\n        else:\n            b = stack.pop()\n            a = stack.pop()\n            if token == "+": stack.append(a + b)\n            elif token == "-": stack.append(a - b)\n            elif token == "*": stack.append(a * b)\n            elif token == "/":\n                if b == 0:\n                    return "Error: Division by zero"\n                stack.append(a / b)\n            elif token == "^": stack.append(a ** b)\n    return stack[0] if stack else "Error"\n\ndef evaluate(expression):\n    """Evaluate an infix expression."""\n    try:\n        postfix = infix_to_postfix(expression)\n        result = evaluate_postfix(postfix)\n        return result\n    except Exception as e:\n        return f"Error: {e}"\n\n# Test\ntests = [\n    "3+4*2",\n    "(3+4)*2",\n    "2^3",\n    "10/(2+3)",\n    "3.5*2+1",\n    "((1+2)*3)^2"\n]\n\nfor expr in tests:\n    result = evaluate(expr)\n    print(f"{expr} = {result}")\n\n# Interactive mode\nprint("\\nInteractive mode (type \'quit\' to exit):")\nwhile True:\n    expr = input("> ")\n    if expr.lower() == "quit":\n        break\n    result = evaluate(expr)\n    print(f"= {result}")\n',
      expectedBehavior:
        "The evaluator correctly converts infix to postfix and evaluates expressions with proper operator precedence and parentheses.",
      hint: "Use two stacks: one for operators, one for output. Handle operator precedence with a dictionary. For postfix evaluation, push numbers onto a stack, pop two for each operator, compute, and push result back.",
    },
    xpReward: 180,
    isBossCheckpoint: true,
  },
  {
    id: "mini-projects-capstone",
    index: 23,
    title: "Mini Projects Capstone",
    theory: [
      {
        title: "Text Adventure Engine: Design",
        content:
          "A text adventure game is an interactive fiction game where players navigate a world by typing commands. It's a perfect capstone project that combines everything you've learned: functions, conditionals, loops, data structures, OOP, and file handling.\\n\\nCore components:\\n- Game state: tracks player location, inventory, health, score\\n- Rooms: have descriptions, exits, items, puzzles\\n- Items: can be picked up, used, combined\\n- Commands: parser that interprets player input\\n- Puzzles: obstacles that require specific items or actions\\n\\nDesign patterns: The Command pattern maps user commands to functions. The State pattern tracks game progression.\\n\\nWe implement a modular, extensible engine where rooms are defined as data (dictionaries) and the engine interprets them.",
        codeExample:
          '# Game Engine Architecture Design\n\n# Room definition\nrooms = {\n    "start": {\n        "description": "You are in a dark forest. Paths lead north and east.",\n        "exits": {"north": "clearing", "east": "cave"},\n        "items": ["torch"],\n        "visited_description": "The familiar forest clearing."\n    },\n    "clearing": {\n        "description": "A sunlit clearing with a strange stone pedestal.",\n        "exits": {"south": "start", "west": "river"},\n        "items": [],\n        "puzzle": {\n            "type": "item_required",\n            "item": "golden_key",\n            "success": "The pedestal opens revealing a hidden passage!",\n            "new_exit": {"down": "treasure_room"}\n        }\n    }\n}\n\n# Item definitions\nitems = {\n    "torch": {"description": "A wooden torch that provides light.", "weight": 1},\n    "golden_key": {"description": "A shimmering golden key.", "weight": 0.5}\n}\n\n# Command parser\ncommands = {\n    "go": "move_player",\n    "take": "take_item",\n    "use": "use_item",\n    "look": "look_around",\n    "inventory": "show_inventory",\n    "help": "show_help",\n    "quit": "quit_game"\n}',
      },
      {
        title: "Text Adventure Engine: Implementation",
        content:
          "Key implementation details:\\n\\nCommand parsing: tokenize user input, identify the verb and noun. Handle synonyms (look/examine, get/take, quit/exit).\\n\\nGame loop: while True: get input -> parse -> execute -> update state -> describe.\\n\\nState management: track visited rooms (to show different descriptions), puzzle states, score.\\n\\nInventory system: player has a bag with weight/item limit. Items can be combined (e.g., match + torch = lit_torch).\\n\\nSaving/loading: serialize game state to JSON so players can resume.\\n\\nError handling: gracefully handle unknown commands, invalid exits, full inventory.",
        codeExample:
          'import json\nimport os\n\nclass GameEngine:\n    def __init__(self):\n        self.player = {\n            "location": "start",\n            "inventory": [],\n            "health": 100,\n            "score": 0,\n            "visited": set(),\n            "flags": {}\n        }\n        self.running = True\n    \n    def get_location_desc(self):\n        loc = self.player["location"]\n        room = rooms[loc]\n        if loc in self.player["visited"] and "visited_description" in room:\n            return room["visited_description"]\n        return room["description"]\n    \n    def do_go(self, direction):\n        loc = self.player["location"]\n        room = rooms[loc]\n        if direction in room.get("exits", {}):\n            self.player["location"] = room["exits"][direction]\n            self.player["visited"].add(loc)\n            return f"You go {direction}.\\n{self.get_location_desc()}"\n        return "You can\'t go that way."\n    \n    def do_take(self, item_name):\n        loc = self.player["location"]\n        room = rooms[loc]\n        if item_name in room.get("items", []):\n            if len(self.player["inventory"]) < 10:\n                self.player["inventory"].append(item_name)\n                room["items"].remove(item_name)\n                return f"You take the {item_name}."\n            return "Your inventory is full!"\n        return "There\'s nothing like that here."\n    \n    def do_inventory(self):\n        inv = self.player["inventory"]\n        if not inv:\n            return "You are carrying nothing."\n        return "You are carrying:\\n" + "\\n".join(f"  - {i}" for i in inv)\n    \n    def parse_and_execute(self, command):\n        command = command.lower().strip()\n        words = command.split()\n        if not words:\n            return ""\n        \n        verb = words[0]\n        noun = " ".join(words[1:]) if len(words) > 1 else ""\n        \n        if verb in ("quit", "exit", "q"):\n            self.running = False\n            return "Thanks for playing!"\n        elif verb in ("go", "move", "walk"):\n            directions = {"n": "north", "s": "south", "e": "east", "w": "west", \n                        "north": "north", "south": "south", "east": "east", "west": "west",\n                        "up": "up", "down": "down"}\n            return self.do_go(directions.get(noun, noun))\n        elif verb in ("take", "get", "pick"):\n            return self.do_take(noun.replace("up ", ""))\n        elif verb in ("inv", "inventory", "i"):\n            return self.do_inventory()\n        elif verb == "look":\n            return self.get_location_desc()\n        elif verb == "help":\n            return "Commands: go [direction], take [item], look, inventory, use [item], help, quit"\n        else:\n            return f"I don\'t understand \'{verb}\'."\n    \n    def run(self):\n        print("=" * 50)\n        print("TEXT ADVENTURE ENGINE")\n        print("=" * 50)\n        print(self.get_location_desc())\n        print()\n        \n        while self.running:\n            cmd = input("> ")\n            result = self.parse_and_execute(cmd)\n            print(result)\n            print()',
      },
      {
        title: "Text Adventure Engine: Advanced Features",
        content:
          "Take your game engine further with: puzzle systems, NPCs (non-player characters), combat, branching storylines, and multiple endings.\\n\\nPuzzle types: item-required puzzles, riddle puzzles (match answer), combination puzzles (use item A on item B), keypad puzzles (enter code).\\n\\nNPCs: characters in rooms that can talk, give items, trade, or block passages until conditions are met.\\n\\nCombat: simple turn-based combat system where player and enemy have hit points and attack power.\\n\\nSave/Load: serialize entire game state (player, visited rooms, flags, inventory) to a JSON save file.\\n\\nMultiple endings: track key story flags that determine which ending the player gets (based on choices made).\\n\\nThis project demonstrates mastery of all Python concepts covered in the course.",
        codeExample:
          '# Advanced Game Features\n\n# Puzzle system\npuzzles = {\n    "stone_pedestal": {\n        "type": "use_item",\n        "required_item": "golden_key",\n        "on_solve": {\n            "message": "The pedestal slides open revealing a staircase!",\n            "set_flag": "pedestal_solved",\n            "add_exit": {"room": "clearing", "direction": "down", "target": "treasury"}\n        }\n    },\n    "riddle_gate": {\n        "type": "riddle",\n        "question": "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",\n        "answer": "echo",\n        "on_solve": {\n            "message": "The gate swings open!",\n            "set_flag": "gate_open"\n        },\n        "on_fail": {\n            "message": "The gate remains shut. Try again."\n        }\n    }\n}\n\n# NPC system\nnpcs = {\n    "old_man": {\n        "room": "start",\n        "greeting": "An old man sits by the fire. \'Welcome, traveler!\'",\n        "dialogue": {\n            "hello": "Well met! I can tell you about this forest.",\n            "forest": "Beware the dark cave to the east. A monster guards great treasure.",\n            "monster": "A fearsome beast! But I\'ve heard it hates bright light...",\n            "light": "A torch might help. Or perhaps something brighter?"\n        },\n        "give_item": {\n            "condition": "flag:talked_about_monster",\n            "item": "old_map"\n        }\n    }\n}\n\n# Combat system\ndef combat(player, enemy):\n    print(f"A {enemy[\'name\']} attacks!")\n    while player[\'health\'] > 0 and enemy[\'health\'] > 0:\n        action = input("Attack (a) or defend (d)? ")\n        if action == \'a\':\n            damage = random.randint(5, 15) + player.get(\'strength\', 0)\n            enemy[\'health\'] -= damage\n            print(f"You hit for {damage} damage!")\n        elif action == \'d\':\n            print("You brace for impact.")\n        if enemy[\'health\'] > 0:\n            damage = random.randint(3, 10)\n            player[\'health\'] -= damage\n            print(f"The {enemy[\'name\']} hits you for {damage} damage!")\n        print(f"Your HP: {player[\'health\']}, {enemy[\'name\']} HP: {enemy[\'health\']}")\n    \n    if player[\'health\'] <= 0:\n        print("You have been defeated!")\n        return False\n    print(f"You defeated the {enemy[\'name\']}!")\n    return True',
      },
    ],
    examples: [
      {
        title: "Simple Text Adventure",
        description: "A minimal but complete text adventure game.",
        code: '# Simple Text Adventure\n\nrooms = {\n    "start": {\n        "desc": "You are in a dark room. There is a door to the north.",\n        "exits": {"north": "hallway"},\n        "items": ["key"]\n    },\n    "hallway": {\n        "desc": "A long hallway with paintings on the walls. Doors lead east and west.",\n        "exits": {"south": "start", "east": "kitchen", "west": "library"}\n    },\n    "kitchen": {\n        "desc": "A messy kitchen. Something smells good. A door leads north.",\n        "exits": {"west": "hallway", "north": "treasure"},\n        "items": ["food"],\n        "locked": {"north": "need key to enter treasure room"}\n    },\n    "library": {\n        "desc": "A dusty library filled with books. A secret passage leads down.",\n        "exits": {"east": "hallway", "down": "secret"}\n    },\n    "treasure": {\n        "desc": "YOU FOUND THE TREASURE! A room full of gold and jewels!"\n    },\n    "secret": {\n        "desc": "A hidden chamber with an ancient artifact.",\n        "items": ["artifact"]\n    }\n}\n\nplayer = {"room": "start", "inventory": []}\n\ndef describe():\n    room = rooms[player["room"]]\n    print(room["desc"])\n    if room.get("items"):\n        print("You see:", ", ".join(room["items"]))\n    if room.get("exits"):\n        print("Exits:", ", ".join(room["exits"].keys()))\n\nwhile True:\n    describe()\n    cmd = input("\\n> ").strip().lower()\n    \n    if cmd == "quit":\n        break\n    elif cmd.startswith("go ") or cmd.startswith("move "):\n        direction = cmd.split()[-1]\n        room = rooms[player["room"]]\n        if direction in room.get("exits", {}):\n            new_room = room["exits"][direction]\n            if isinstance(new_room, str):\n                player["room"] = new_room\n            else:\n                print("You can\'t go that way.")\n        else:\n            print("You can\'t go that way.")\n    elif cmd.startswith("take "):\n        item = cmd[5:]\n        room = rooms[player["room"]]\n        if item in room.get("items", []):\n            player["inventory"].append(item)\n            room["items"].remove(item)\n            print(f"Taken.")\n        else:\n            print("Not here.")\n    elif cmd == "inventory":\n        print("Inventory:", ", ".join(player["inventory"]) if player["inventory"] else "Empty")\n    else:\n        print("I don\'t understand.")',
        output:
          "You are in a dark room. There is a door to the north.\nYou see: key\nExits: north\n\n> ... (interactive gameplay)",
      },
      {
        title: "Save/Load System",
        description: "Serialize and deserialize game state to JSON.",
        code: 'import json\nimport os\n\nSAVE_FILE = "savegame.json"\n\ndef save_game(player_state, rooms_state):\n    save_data = {\n        "player": player_state,\n        "rooms": rooms_state\n    }\n    with open(SAVE_FILE, "w") as f:\n        json.dump(save_data, f, indent=2)\n    print("Game saved!")\n\ndef load_game():\n    if not os.path.exists(SAVE_FILE):\n        print("No save file found.")\n        return None, None\n    with open(SAVE_FILE, "r") as f:\n        save_data = json.load(f)\n    print("Game loaded!")\n    return save_data["player"], save_data["rooms"]\n\n# Example state\ndemo_player = {\n    "room": "hallway",\n    "inventory": ["key", "torch"],\n    "health": 85,\n    "score": 50,\n    "flags": {"pedestal_solved": True}\n}\n\ndemo_rooms = {\n    "start": {"description": "...", "exits": {"north": "hallway"}, "items": []}\n}\n\n# Save\nsave_game(demo_player, demo_rooms)\n\n# Load\nplayer, rooms = load_game()\nif player:\n    print(f"Player location: {player[\'room\']}")\n    print(f"Inventory: {player[\'inventory\']}")\n    print(f"Score: {player[\'score\']}")',
        output:
          "Game saved!\nGame loaded!\nPlayer location: hallway\nInventory: ['key', 'torch']\nScore: 50",
      },
      {
        title: "Command Parser with Synonyms",
        description:
          "Robust natural language command parser for text adventures.",
        code: 'def parse_command(text):\n    text = text.lower().strip()\n    words = text.split()\n    \n    # Verb synonyms\n    verb_map = {\n        "go": "go", "walk": "go", "move": "go", "run": "go",\n        "take": "take", "get": "take", "grab": "take", "pick": "take",\n        "use": "use", "activate": "use", "apply": "use",\n        "look": "look", "examine": "look", "inspect": "look", "describe": "look",\n        "inventory": "inventory", "inv": "inventory", "i": "inventory",\n        "help": "help", "?": "help",\n        "quit": "quit", "exit": "quit", "q": "quit",\n        "save": "save", "load": "load"\n    }\n    \n    # Direction synonyms\n    direction_map = {\n        "north": "north", "n": "north", "nort": "north",\n        "south": "south", "s": "south", "sout": "south",\n        "east": "east", "e": "east",\n        "west": "west", "w": "west",\n        "up": "up", "u": "up", "upstairs": "up",\n        "down": "down", "d": "down", "downstairs": "down",\n        "northeast": "northeast", "ne": "northeast",\n        "northwest": "northwest", "nw": "northwest",\n        "southeast": "southeast", "se": "southeast",\n        "southwest": "southwest", "sw": "southwest",\n        "inside": "inside", "in": "inside",\n        "outside": "outside", "out": "outside"\n    }\n    \n    verb = verb_map.get(words[0], None)\n    if not verb:\n        return None, None, f"I don\'t know how to \'{words[0]}\'."\n    \n    if verb == "go":\n        # Try to extract direction\n        for word in words[1:]:\n            if word in direction_map:\n                return verb, direction_map[word], None\n        # Handle "go north" vs just "north"\n        for word in direction_map:\n            if word in text:\n                return verb, direction_map[word], None\n        return verb, None, "Go where?"\n    \n    if verb in ("take", "use"):\n        # Extract the object (skip words like "the", "up")\n        skip_words = {"the", "a", "an", "up", "at"}\n        noun_words = [w for w in words[1:] if w not in skip_words]\n        if noun_words:\n            return verb, " ".join(noun_words), None\n        return verb, None, f"What do you want to {verb}?"\n    \n    return verb, None, None\n\n# Test\ntests = [\n    "go north", "walk n", "move east", "run south",\n    "take the key", "get up the torch", "grab apple",\n    "use golden key on door",\n    "look", "inspect room",\n    "inventory", "i",\n    "quit", "q"\n]\nfor t in tests:\n    verb, noun, error = parse_command(t)\n    if error:\n        print(f"\'{t}\' -> ERROR: {error}")\n    else:\n        print(f"\'{t}\' -> ({verb}, {noun})")',
        output:
          "'go north' -> (go, north)\n'walk n' -> (go, north)\n'move east' -> (go, east)\n'run south' -> (go, south)\n'take the key' -> (take, key)\n'get up the torch' -> (take, torch)\n...\n'i' -> (inventory, None)\n'q' -> (quit, None)",
      },
    ],
    challenges: [
      {
        prompt:
          "Create a room with a riddle puzzle. The player must answer correctly to proceed.",
        starterCode:
          '# Riddle puzzle room\npuzzle_room = {\n    "description": "You stand before a massive stone door with words carved into it:",\n    "riddle": "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",\n    "answer": "map",\n    "on_correct": "The stone door swings open!",\n    "on_incorrect": "The door remains shut...",\n    "reward_exit": "treasury",\n    "attempts": 3\n}\n\ndef solve_riddle(room):\n    print(room["description"])\n    print()\n    print(room["riddle"])\n    print()\n    for attempt in range(room["attempts"]):\n        answer = input("Your answer: ").strip().lower()\n        if answer == room["answer"]:\n            print(room["on_correct"])\n            return room["reward_exit"]\n        else:\n            print(room["on_incorrect"])\n            print(f"Attempts remaining: {room[\'attempts\'] - attempt - 1}")\n    print("The door seals forever!")\n    return None\n\n# Test\nnext_room = solve_riddle(puzzle_room)\nprint(f"Next room: {next_room}")',
        expectedOutput:
          "Interactive riddle game. Player has 3 attempts to answer 'map'.",
        hints: [
          "Use .lower().strip() to normalize answer",
          "Track remaining attempts",
          "Return the next room name on success, None on failure",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Implement a turn-based combat system for the text adventure. Player and enemy take turns attacking. Include attack and defend actions.",
        starterCode:
          'import random\n\ndef combat(player_hp, enemy_name, enemy_hp, enemy_power):\n    print(f"A {enemy_name} appears! ({enemy_hp} HP)")\n    while player_hp > 0 and enemy_hp > 0:\n        print(f"\\nYour HP: {player_hp} | {enemy_name}: {enemy_hp}")\n        action = input("Action (attack/defend): ").strip().lower()\n        # Player turn\n        if action == "attack":\n            damage = random.randint(5, 15)\n            enemy_hp -= damage\n            print(f"You hit the {enemy_name} for {damage} damage!")\n        elif action == "defend":\n            print("You brace for the attack!")\n        else:\n            print("Invalid action! You lose your turn!\")\n        # Enemy turn (if alive)\n        if enemy_hp > 0:\n            damage = random.randint(3, enemy_power)\n            if action == "defend":\n                damage = max(0, damage - 5)\n            player_hp -= damage\n            print(f"The {enemy_name} hits you for {damage} damage!\")\n    \n    if player_hp <= 0:\n        print(f"\\nYou were defeated by the {enemy_name}!\")\n        return False, player_hp\n    else:\n        print(f"\\nYou defeated the {enemy_name}!\")\n        return True, player_hp\n\n# Test combat\nwin, hp = combat(100, "Goblin", 30, 8)\nprint(f"Victory: {win}, HP remaining: {hp}")',
        expectedOutput:
          "Interactive combat simulation. Player fights a Goblin with attack/defend options.",
        hints: [
          "Use random.randint() for damage variation",
          "Defending reduces incoming damage",
          "Combat ends when either HP reaches 0",
          "Return (victory_bool, remaining_hp)",
        ],
        difficulty: "medium",
      },
      {
        prompt:
          "Create a complete mini text adventure with at least 5 rooms, 3 items, 1 puzzle, and save/load functionality.",
        starterCode:
          '# Build Your Own Text Adventure!\n# Define rooms, items, puzzles\n# Implement game loop with command parsing\n# Add save/load with JSON\n\nimport json\nimport os\n\nSAVE_FILE = "adventure_save.json"\n\n# Define your world here\nrooms = {\n    "start": {\n        "desc": "You wake up in a mysterious forest. A path leads north.",\n        "exits": {"north": "village_gate"},\n        "items": ["stick"]\n    },\n    # Add more rooms...\n}\n\nitems = {\n    "stick": {"desc": "A sturdy wooden stick.", "usable": False},\n    # Add more items...\n}\n\nplayer = {\n    "room": "start",\n    "inventory": [],\n    "health": 100,\n    "score": 0,\n    "visited": set(),\n    "flags": {}\n}\n\ndef describe_room():\n    room = rooms[player["room"]]\n    print("\\n" + room["desc"])\n    if room.get("items"):\n        print("Items here:", ", ".join(room["items"]))\n    print("Exits:", ", ".join(room.get("exits", {}).keys()))\n\n# Implement more functions...\n\n# Game loop\ndescribe_room()\nwhile True:\n    cmd = input("\\n> ").strip().lower()\n    if cmd == "quit":\n        break\n    # Parse and execute commands\n    print("You can\'t do that.")',
        expectedOutput:
          "A complete playable mini text adventure game with multiple rooms, items, puzzles, and save/load.",
        hints: [
          "Start with 3 rooms and expand",
          "Use a dictionary for rooms with desc, exits, items",
          "Implement go, take, inventory commands first",
          "Add save/load last",
        ],
        difficulty: "hard",
      },
    ],
    quiz: [
      {
        type: "mcq",
        question:
          "What is the core component that runs continuously in a text adventure game?",
        options: ["Event loop", "Game loop", "Main function", "Parser"],
        answer: "Game loop",
        explanation:
          "The game loop repeatedly gets input, processes it, updates game state, and displays results until the player quits.",
      },
      {
        type: "fill-blank",
        question:
          "The design pattern that maps user commands to handler functions is called the ____ pattern.",
        answer: "Command",
        explanation:
          "The Command pattern encapsulates a request as an object, allowing parameterization and queuing of requests.",
      },
      {
        type: "mcq",
        question:
          "What format is typically used to save game state in Python text adventures?",
        options: ["CSV", "JSON", "XML", "Binary"],
        answer: "JSON",
        explanation:
          "JSON is human-readable, easy to serialize/deserialize with Python's json module, and perfect for saving game state.",
      },
      {
        type: "code-output",
        question:
          "What does this command parser return for 'get the golden key'?",
        code: "cmd = 'get the golden key'\nwords = cmd.lower().split()\nskip = {'the', 'a', 'an'}\nnoun = ' '.join(w for w in words[1:] if w not in skip)\nprint(noun)",
        options: ["get", "golden key", "the golden key", "key"],
        answer: "golden key",
        explanation:
          "Split removes 'the' (in skip set), leaving 'golden' and 'key' joined as 'golden key'.",
      },
      {
        type: "spot-bug",
        question: "What is wrong with this command parser?",
        code: "if cmd.startswith('go'):\n    direction = cmd.split()[1]\n    print(f'Going {direction}')",
        options: [
          "IndexError if only 'go' is typed",
          "startswith is wrong method",
          "Should use regex",
          "Nothing wrong",
        ],
        answer: "IndexError if only 'go' is typed",
        explanation:
          "If the user types just 'go' without a direction, cmd.split() returns ['go'], and index [1] raises IndexError.",
      },
      {
        type: "fill-blank",
        question:
          "The data structure that tracks which rooms a player has visited is a ____",
        answer: "set",
        explanation:
          "A set is ideal for tracking visited rooms because it stores unique items and has O(1) membership testing.",
      },
      {
        type: "mcq",
        question:
          "What mechanism allows locked doors to open after a condition is met?",
        options: ["Flags", "Functions", "Loops", "Exceptions"],
        answer: "Flags",
        explanation:
          "Game flags (boolean state variables) track conditions like 'has_solved_puzzle' and control whether doors open or remain locked.",
      },
      {
        type: "code-output",
        question: "What does this code output?",
        code: "inventory = ['key', 'torch', 'map']\nprint('You have', len(inventory), 'items:')\nfor item in inventory:\n    print('- ' + item)",
        answer: "You have 3 items:\n- key\n- torch\n- map",
        explanation:
          "len(inventory) is 3. The for loop iterates through the list and prints each item with '- ' prefix.",
      },
    ],
    funTask: {
      title: "Complete Text Adventure Engine",
      description:
        "Build a fully featured text adventure game engine. Create a world with 8+ rooms, 5+ items, NPCs, puzzles, combat, save/load, and multiple endings. This is the capstone final project.",
      instructions: [
        "Create a world with at least 8 interconnected rooms with detailed descriptions",
        "Include at least 5 items that can be taken, used, or combined",
        "Include an NPC that can talk and give items based on conversation flags",
        "Include a riddle or puzzle that blocks progress until solved",
        "Include a combat encounter with a monster",
        "Implement save/load using JSON serialization",
        "Implement a command parser with synonyms and error handling",
        "Track score and provide a win condition (find treasure, defeat boss, escape)",
        "Include at least 2 different endings based on player choices",
        "Provide help command and detailed room descriptions",
      ],
      starterCode:
        '# Complete Text Adventure Engine\n# Final Capstone Project\n\nimport json\nimport os\nimport random\n\nSAVE_FILE = "adventure_save.json"\n\n# ========== WORLD DEFINITION ==========\nrooms = {\n    "forest_clearing": {\n        "desc": "A sunlit forest clearing. Birds chirp overhead. Paths lead north, east, and south.",\n        "vis_desc": "The familiar forest clearing. You notice some berries you missed before.",\n        "exits": {"north": "cave_entrance", "east": "dark_forest", "south": "village_gate"},\n        "items": ["berries"]\n    },\n    "village_gate": {\n        "desc": "The entrance to a small village. An old man sits by the gate.",\n        "exits": {"north": "forest_clearing", "south": "market_square"},\n        "npc": "old_man"\n    },\n    "market_square": {\n        "desc": "A bustling market square. Shops line the streets. A fountain stands in the center.",\n        "exits": {"north": "village_gate", "east": "blacksmith", "west": "inn"},\n        "items": ["coin"]\n    },\n    "blacksmith": {\n        "desc": "The blacksmith shop. Weapons and tools hang on the walls.",\n        "exits": {"west": "market_square"},\n        "items": ["sword"]\n    },\n    "inn": {\n        "desc": "A cozy inn with a warm fireplace. The innkeeper offers you a room.",\n        "exits": {"east": "market_square", "up": "inn_room"}\n    },\n    "inn_room": {\n        "desc": "A small but comfortable room with a bed and a desk. A book lies open on the desk.",\n        "exits": {"down": "inn"},\n        "items": ["old_map"]\n    },\n    "dark_forest": {\n        "desc": "The forest grows dark and eerie. Strange sounds echo around you.",\n        "exits": {"west": "forest_clearing", "north": "haunted_temple"},\n        "items": ["torch"]\n    },\n    "haunted_temple": {\n        "desc": "An ancient overgrown temple. A massive stone door blocks the entrance deeper inside.",\n        "exits": {"south": "dark_forest"},\n        "puzzle": {\n            "riddle": "I can be cracked, made, told, and played. What am I?",\n            "answer": "joke",\n            "on_solve": {\n                "message": "The stone door grinds open, revealing a passage below!",\n                "new_exit": {"down": "treasure_chamber"}\n            }\n        }\n    },\n    "cave_entrance": {\n        "desc": "A dark cave entrance. You hear growling from within.",\n        "exits": {"south": "forest_clearing", "down": "goblin_lair"}\n    },\n    "goblin_lair": {\n        "desc": "A goblin lair! A goblin guards a chest in the corner.",\n        "exits": {"up": "cave_entrance"},\n        "monster": {"name": "Goblin", "hp": 30, "power": 8, "reward": "goblin_key"}\n    },\n    "treasure_chamber": {\n        "desc": "A vast chamber filled with treasure! You see:\n  - A chest overflowing with gold\n  - A magnificent crown\n  - A glowing sword on a pedestal",\n        "items": ["crown", "glowing_sword", "treasure_chest"],\n        "ending": "good"\n    }\n}\n\nitems_info = {\n    "berries": {"desc": "Fresh wild berries. They look edible.", "heal": 15},\n    "stick": {"desc": "A sturdy wooden stick.", "damage": 3},\n    "coin": {"desc": "A shiny gold coin.", "value": 1},\n    "sword": {"desc": "A sharp iron sword. Much better than a stick!", "damage": 10},\n    "torch": {"desc": "A wooden torch. It can be lit to provide light.", "light_source": True},\n    "old_map": {"desc": "An old map showing the forest and a marked location for the temple."},\n    "goblin_key": {"desc": "A rusty key taken from the goblin."},\n    "crown": {"desc": "A magnificent crown studded with jewels!"},\n    "glowing_sword": {"desc": "A legendary sword that pulses with light!", "damage": 20},\n    "treasure_chest": {"desc": "A chest overflowing with gold coins and gems!"}\n}\n\n# ========== PLAYER STATE ==========\nplayer = {\n    "room": "forest_clearing",\n    "inventory": [],\n    "health": 100,\n    "max_health": 100,\n    "score": 0,\n    "visited": set(),\n    "flags": {},\n    "alive": True\n}\n\n# ========== COMMAND PARSER ==========\nverb_map = {\n    "go": "go", "walk": "go", "move": "go", "run": "go",\n    "take": "take", "get": "take", "grab": "take", "pick": "take",\n    "use": "use", "activate": "use", "apply": "use",\n    "look": "look", "examine": "look", "inspect": "look", "l": "look",\n    "inventory": "inventory", "inv": "inventory", "i": "inventory",\n    "help": "help", "?": "help",\n    "quit": "quit", "exit": "quit", "q": "quit",\n    "save": "save", "load": "load",\n    "attack": "attack", "fight": "attack"\n}\n\ndirection_map = {\n    "north": "north", "n": "north",\n    "south": "south", "s": "south",\n    "east": "east", "e": "east",\n    "west": "west", "w": "west",\n    "up": "up", "u": "up",\n    "down": "down", "d": "down"\n}\n\n# ========== GAME FUNCTIONS ==========\n\ndef describe_room():\n    """Display the current room description."""\n    room = rooms[player["room"]]\n    if player["room"] in player["visited"] and "vis_desc" in room:\n        print(f\"\\n{room[\'vis_desc\']}\")\n    else:\n        print(f\"\\n{room[\'desc\']}\")\n    \n    if room.get(\"items\"):\n        items_here = [items_info[i][\"desc\"] for i in room[\"items\"] if i in items_info]\n        for i in room[\"items\"]:\n            if i in items_info:\n                print(f\"  You see: {items_info[i][\'desc\']}\")\n    \n    if \"npc\" in room:\n        npc_name = room[\"npc\"]\n        print(f\"  {npc_data[npc_name][\'greeting\']}\")\n    \n    if room.get(\"exits\"):\n        print(f\"  Exits: {\', \'.join(room[\'exits\'].keys())}\")\n    \n    player[\"visited\"].add(player[\"room\"])\n\ndef do_go(direction):\n    """Move the player in a direction if possible."""\n    room = rooms[player[\"room\"]]\n    if direction in room.get(\"exits\", {}):\n        player[\"room\"] = room[\"exits\"][direction]\n        describe_room()\n    else:\n        print(f\"You can\'t go {direction}.\")\n\ndef do_take(item_name):\n    """Take an item from the current room."""\n    room = rooms[player[\"room\"]]\n    found = [i for i in room.get(\"items\", []) if item_name in i]\n    if found:\n        item = found[0]\n        if len(player[\"inventory\"]) < 10:\n            player[\"inventory\"].append(item)\n            room[\"items\"].remove(item)\n            print(f\"You take the {item}.\")\n        else:\n            print(\"Your inventory is full!\")\n    else:\n        print(\"There\'s nothing like that here.\")\n\ndef do_inventory():\n    """Show the player\'s inventory."""\n    if not player[\"inventory\"]:\n        print(\"You are carrying nothing.\")\n        return\n    print(\"Inventory:\")\n    for item in player[\"inventory\"]:\n        desc = items_info.get(item, {}).get(\"desc\", \"Unknown item\")\n        print(f\"  - {item}: {desc}\")\n    print(f\"\\nHealth: {player[\'health\']}/{player[\'max_health\']}\")\n    print(f\"Score: {player[\'score\']}\")\n\ndef do_use(item_name):\n    """Use an item from inventory."""\n    if item_name not in player[\"inventory\"]:\n        print(f\"You don\'t have {item_name}.\")\n        return\n    # Check for healing items\n    heal = items_info.get(item_name, {}).get(\"heal\", 0)\n    if heal:\n        player[\"health\"] = min(player[\"max_health\"], player[\"health\"] + heal)\n        player[\"inventory\"].remove(item_name)\n        print(f\"You use the {item_name}. Health restored to {player[\'health\']}!\")\n        return\n    print(f\"You can\'t use the {item_name} here.\")\n\ndef do_attack():\n    """Attack a monster in the current room."""\n    room = rooms[player[\"room\"]]\n    if \"monster\" not in room:\n        print(\"There\'s nothing to attack here.\")\n        return\n    monster = room[\"monster\"]\n    # Simple combat\n    player_damage = sum(items_info.get(i, {}).get(\"damage\", 2) for i in player[\"inventory\"] if \"damage\" in items_info.get(i, {}))\n    if not player_damage:\n        player_damage = 2  # Fists\n    \n    while monster[\"hp\"] > 0 and player[\"health\"] > 0:\n        print(f\"\\nYou attack the {monster[\'name\']}!\")\n        damage = random.randint(int(player_damage * 0.5), int(player_damage * 1.5))\n        monster[\"hp\"] -= damage\n        print(f\"You deal {damage} damage!\")\n        if monster[\"hp\"] <= 0:\n            print(f\"You defeated the {monster[\'name\']}!\")\n            player[\"score\"] += 50\n            if \"reward\" in monster:\n                player[\"inventory\"].append(monster[\"reward\"])\n                print(f\"The {monster[\'name\']} drops {monster[\'reward\']}!\")\n            del room[\"monster\"]\n            return\n        monster_damage = random.randint(1, monster[\"power\"])\n        player[\"health\"] -= monster_damage\n        print(f\"The {monster[\'name\']} hits you for {monster_damage} damage!\")\n    \n    if player[\"health\"] <= 0:\n        print(\"You have been defeated! Game Over!\")\n        player[\"alive\"] = False\n\ndef do_save():\n    """Save the game state to a JSON file."""\n    save_data = {\n        \"player\": player,\n        \"rooms\": rooms\n    }\n    with open(SAVE_FILE, \"w\") as f:\n        json.dump(save_data, f, indent=2)\n    print(\"Game saved!\")\n\ndef do_load():\n    """Load the game state from a JSON file."""\n    global player, rooms\n    if not os.path.exists(SAVE_FILE):\n        print(\"No save file found.\")\n        return False\n    with open(SAVE_FILE, \"r\") as f:\n        save_data = json.load(f)\n    player = save_data[\"player\"]\n    rooms = save_data[\"rooms\"]\n    print(\"Game loaded!\")\n    describe_room()\n    return True\n\n# ========== NPC DATA ==========\nnpc_data = {\n    \"old_man\": {\n        \"greeting\": \"An old man greets you: \'Welcome, traveler! Ask me about the forest.\'\",\n        \"dialogue\": {\n            \"forest\": \"The forest is ancient and full of secrets. The dark forest hides a haunted temple.\",\n            \"temple\": \"Deep in the dark forest lies a forgotten temple. The door requires a clever mind to open.\",\n            \"cave\": \"Beware the cave to the north! A vicious goblin guards treasure within.\",\n            \"help\": \"I can tell you about: forest, temple, cave\"\n        }\n    }\n}\n\n# ========== MAIN GAME LOOP ==========\ndef main():\n    print(\"=\" * 60)\n    print(\"TEXT ADVENTURE: THE QUEST FOR THE TREASURE\")\n    print(\"=\" * 60)\n    print(\"Type \'help\' for commands, \'quit\' to exit.\")\n    \n    # Check for save file\n    if os.path.exists(SAVE_FILE):\n        if input(\"Load saved game? (y/n): \").lower() == \"y\":\n            do_load()\n            print(\"\\nContinue your adventure!\")\n        else:\n            describe_room()\n    else:\n        describe_room()\n    \n    while player[\"alive\"]:\n        cmd = input(\"\\n> \").strip().lower()\n        \n        if not cmd:\n            continue\n        \n        words = cmd.split()\n        verb = verb_map.get(words[0])\n        \n        if not verb:\n            print(f\"I don\'t understand \'{words[0]}\'. Type \'help\' for commands.\")\n            continue\n        \n        if verb == \"go\":\n            direction = None\n            for word in words[1:]:\n                if word in direction_map:\n                    direction = direction_map[word]\n                    break\n            if not direction:\n                # Check if any word in command matches a direction\n                for word in direction_map:\n                    if word in cmd:\n                        direction = direction_map[word]\n                        break\n            if direction:\n                do_go(direction)\n            else:\n                print(\"Go where?\")\n        \n        elif verb == \"take\":\n            skip_words = {\"the\", \"a\", \"an\", \"up\"}\n            noun = \" \".join(w for w in words[1:] if w not in skip_words)\n            if noun:\n                do_take(noun)\n            else:\n                print(\"Take what?\")\n        \n        elif verb == \"use\":\n            skip_words = {\"the\", \"a\", \"an\"}\n            noun = \" \".join(w for w in words[1:] if w not in skip_words)\n            if noun:\n                do_use(noun)\n            else:\n                print(\"Use what?\")\n        \n        elif verb == \"look\":\n            describe_room()\n        \n        elif verb == \"inventory\":\n            do_inventory()\n        \n        elif verb == \"attack\":\n            do_attack()\n        \n        elif verb == \"save\":\n            do_save()\n        \n        elif verb == \"load\":\n            do_load()\n        \n        elif verb == \"help\":\n            print(\"\"\"\nAvailable commands:\n  go [direction] - Move in a direction (north, south, east, west, up, down)\n  take [item]    - Pick up an item\n  use [item]     - Use an item from your inventory\n  look           - Examine the current room\n  inventory / i  - Show your inventory, health, and score\n  attack / fight - Attack a monster in the room\n  talk [topic]   - Talk to an NPC about a topic\n  save           - Save your game\n  load           - Load your saved game\n  help / ?       - Show this help\n  quit / q       - Quit the game\n\"\"\")\n        \n        elif verb == \"talk\":\n            npc = None\n            room = rooms[player[\"room\"]]\n            if \"npc\" in room:\n                npc = npc_data.get(room[\"npc\"])\n            if npc:\n                topic = \" \".join(words[1:]) if len(words) > 1 else \"\"\n                if topic in npc[\"dialogue\"]:\n                    print(f\"\\n{room[\'npc\'].replace(\'_\', \' \').title()}: {npc[\'dialogue\'][topic]}\")\n                else:\n                    print(f\"\\n{room[\'npc\'].replace(\'_\', \' \').title()}: {npc[\'dialogue\'].get(\'help\', \'I don\'t know about that.\')}\")\n            else:\n                print(\"There\'s no one to talk to here.\")\n        \n        elif verb == \"quit\":\n            if input(\"Are you sure you want to quit? (y/n): \").lower() == \"y\":\n                print(\"Thanks for playing!\")\n                break\n        \n        else:\n            print(f\"I don\'t understand \'{words[0]}\'. Type \'help\' for commands.\")\n        \n        # Check for win condition\n        if player[\"room\"] == \"treasure_chamber\":\n            print(\"\\n\" + \"=\" * 60)\n            print(\"CONGRATULATIONS! YOU FOUND THE TREASURE!\")\n            print(\"=\" * 60)\n            print(f\"\\nFinal Score: {player[\'score\']}\")\n            print(f\"Items Collected: {len(player[\'inventory\'])}\")\n            print(f\"Rooms Explored: {len(player[\'visited\'])}\")\n            print(\"\\nYou are a true adventurer!\")\n            break\n\nif __name__ == \"__main__\":\n    main()',
      expectedBehavior:
        "A complete, playable text adventure game with 8+ rooms, items, NPCs, puzzles, combat, save/load, and multiple endings.",
      hint: "Start with the game loop and basic commands (go, take, look, inventory). Add rooms one by one, testing navigation. Then add items, NPCs, puzzles, and combat. Finally implement save/load. Test each feature before moving on.",
    },
    xpReward: 200,
  },
];

export const BADGES: Badge[] = [
  {
    id: "first-code",
    name: "First Code",
    description: "Ran your first Python program",
    icon: "code",
  },
  {
    id: "loop-master",
    name: "Loop Master",
    description: "Completed all loop challenges",
    icon: "repeat",
  },
  {
    id: "bug-slayer",
    name: "Bug Slayer",
    description: "Fixed 10 spot-the-bug questions",
    icon: "bug",
  },
  {
    id: "boss-conqueror",
    name: "Boss Conqueror",
    description: "Defeated the Boss Level",
    icon: "trophy",
  },
  {
    id: "string-artist",
    name: "String Artist",
    description: "Mastered string manipulation",
    icon: "text",
  },
  {
    id: "function-fury",
    name: "Function Fury",
    description: "Completed all function challenges",
    icon: "zap",
  },
  {
    id: "oop-architect",
    name: "OOP Architect",
    description: "Built a complete class hierarchy",
    icon: "layers",
  },
  {
    id: "data-wrangler",
    name: "Data Wrangler",
    description: "Mastered dictionaries and sets",
    icon: "database",
  },
  {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Got 100% on 3 chapter quizzes",
    icon: "brain",
  },
  {
    id: "completionist",
    name: "Completionist",
    description: "Completed all 24 chapters",
    icon: "star",
  },
  {
    id: "recursion-wizard",
    name: "Recursion Wizard",
    description: "Mastered recursive functions",
    icon: "refresh",
  },
  {
    id: "speed-typer",
    name: "Speed Typer",
    description: "Completed a speed typing challenge",
    icon: "keyboard",
  },
];

export interface ChapterProgress {
  theoryDone: boolean;
  challengesCompleted: string[];
  quizScore: number;
  funTaskDone: boolean;
  xpEarned: number;
}

export function getXPThreshold(level: number): number {
  return Math.max(1, level) * 500;
}

export function getLevelFromXP(xp: number): number {
  let level = 1;
  while (xp >= getXPThreshold(level)) {
    xp -= getXPThreshold(level);
    level += 1;
  }
  return level;
}

export function getXPToNextLevel(xp: number): number {
  let level = 1;
  let remaining = xp;
  while (remaining >= getXPThreshold(level)) {
    remaining -= getXPThreshold(level);
    level += 1;
  }
  return getXPThreshold(level) - remaining;
}

export function getLevelProgress(xp: number): {
  level: number;
  current: number;
  required: number;
  pct: number;
} {
  let level = 1;
  let remaining = Math.max(0, xp);
  while (remaining >= getXPThreshold(level)) {
    remaining -= getXPThreshold(level);
    level += 1;
  }
  const required = getXPThreshold(level);
  return {
    level,
    current: remaining,
    required,
    pct: required > 0 ? (remaining / required) * 100 : 0,
  };
}

export function getChapterProgressPercent(cp?: ChapterProgress): number {
  if (!cp) return 0;
  return (
    [
      cp.theoryDone,
      cp.challengesCompleted.length > 0,
      cp.quizScore > 0,
      cp.funTaskDone,
    ].filter(Boolean).length * 25
  );
}

export function isChapterComplete(cp?: ChapterProgress): boolean {
  if (!cp) return false;
  return Boolean(
    cp.theoryDone &&
    cp.challengesCompleted.length > 0 &&
    cp.quizScore > 0 &&
    cp.funTaskDone,
  );
}

export function isChapterUnlocked(
  chapterIndex: number,
  completedChapters: string[],
  freeRoam = false,
): boolean {
  if (chapterIndex === 0 || freeRoam) return true;
  const prev = CHAPTERS[chapterIndex - 1];
  return !prev || completedChapters.includes(prev.id);
}

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

export function getChapterByIndex(index: number): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.index === index);
}

export function getTotalChapters(): number {
  return CHAPTERS.length;
}

export function getChaptersForMenu(): Chapter[] {
  return CHAPTERS.filter((chapter) => !chapter.isBossCheckpoint || true).map(
    (chapter) => ({
      ...chapter,
      theory: [],
      examples: [],
      challenges: [],
      quiz: [],
      funTask: {
        title: "",
        description: "",
        instructions: [],
        starterCode: "",
        expectedBehavior: "",
        hint: "",
      },
    }),
  );
}
