// Game Maker project content, carried over from the v1 capstone boss.
export interface GameTemplate {
  label: string;
  blurb: string;
  code: string;
}

export interface GameMakerLevel {
  title: string;
  description: string;
  instruction: string;
}

export const GAME_MAKER_LEVELS: GameMakerLevel[] = [
  {
    title: "Game Maker Studio",
    description: "Choose a template and make it your own.",
    instruction:
      "Pick one of the templates to fill the editor, then run and modify it. Your project must use a loop, a function and a score.",
  },
  {
    title: "Add Scoring",
    description: "Track and display a score.",
    instruction:
      "Add a score variable that increases when the player succeeds and is shown in the output.",
  },
  {
    title: "Add Difficulty",
    description: "Make the game harder as it goes.",
    instruction:
      "Increase difficulty as the game progresses (faster speed, fewer chances, or larger numbers).",
  },
  {
    title: "Add UI Elements",
    description: "Give the game a title and game-over screen.",
    instruction:
      "Print a title screen and a game-over screen that shows the final score.",
  },
  {
    title: "Input Handling",
    description: "Handle player input gracefully.",
    instruction:
      "Use input() and validate each entry so bad input does not crash the game.",
  },
  {
    title: "Add Power-ups",
    description: "Give the player a special ability.",
    instruction: "Add at least one power-up that grants a temporary advantage.",
  },
  {
    title: "High Score System",
    description: "Remember and display the best score.",
    instruction:
      "Store a high score, show it at the start of each game and update it when beaten.",
  },
  {
    title: "Visual Feedback",
    description: "Celebrate key events in the terminal.",
    instruction:
      "Add ASCII art or special characters for big moments: scoring, power-ups, game over.",
  },
  {
    title: "Polish & Refactor",
    description: "Clean up your code.",
    instruction:
      "Refactor into small functions with docstrings and comments explaining each part.",
  },
  {
    title: "Boss Judge",
    description: "Submit your final project for judgement.",
    instruction:
      "Run your game and check every line of the rubric honestly. Complete all checks to defeat the final boss.",
  },
];

export const GAME_TEMPLATES: GameTemplate[] = [
  {
    label: "Number Guesser",
    blurb: "Guess a secret number with hot/cold hints.",
    code: `import random

def number_guesser():
    number = random.randint(1, 100)
    attempts = 0
    print("=== NUMBER GUESSER ===")
    print("Guess a number between 1 and 100")
    while True:
        try:
            guess = int(input("Your guess: "))
        except ValueError:
            print("Please enter a valid number")
            continue
        attempts += 1
        if guess < number:
            print("Too low!")
        elif guess > number:
            print("Too high!")
        else:
            print(f"Correct! You got it in {attempts} attempts!")
            break

number_guesser()`,
  },
  {
    label: "Text Adventure",
    blurb: "Branching story with rooms and choices.",
    code: `def start_adventure():
    print("=== TEXT ADVENTURE ===")
    print("You wake up in a mysterious room.")
    score = 0
    choice = input("Do you go LEFT or RIGHT? ").lower()
    if choice == "left":
        print("You find a treasure chest! +10 points")
        score += 10
    elif choice == "right":
        print("A dragon appears! Game Over!")
    else:
        print("You wander aimlessly...")
    print(f"Final score: {score}")

start_adventure()`,
  },
  {
    label: "Rock Paper Scissors",
    blurb: "Best-of-five against the computer.",
    code: `import random

def rock_paper_scissors():
    choices = ["rock", "paper", "scissors"]
    score = 0
    print("=== ROCK PAPER SCISSORS ===")
    for round_no in range(1, 6):
        player = input("Rock, Paper, or Scissors? ").lower()
        if player not in choices:
            print("Invalid choice!")
            continue
        computer = random.choice(choices)
        print(f"Computer chose: {computer}")
        if player == computer:
            print("Tie!")
        elif (player, computer) in [("rock", "scissors"), ("paper", "rock"), ("scissors", "paper")]:
            print("You win!")
            score += 1
        else:
            print("You lose!")
    print(f"Final score: {score}/5")

rock_paper_scissors()`,
  },
  {
    label: "Quiz Game",
    blurb: "Ask three questions and tally the score.",
    code: `def quiz_game():
    questions = [
        {"q": "What is 2 + 2?", "a": "4"},
        {"q": "What color is the sky?", "a": "blue"},
        {"q": "Is Python a snake?", "a": "yes"},
    ]
    score = 0
    print("=== QUIZ GAME ===")
    for i, q in enumerate(questions, 1):
        answer = input(f"Q{i}: {q['q']} ").lower()
        if answer == q["a"]:
            print("Correct!")
            score += 1
        else:
            print(f"Wrong! Answer: {q['a']}")
    print(f"Final score: {score}/{len(questions)}")

quiz_game()`,
  },
  {
    label: "Tic-Tac-Toe",
    blurb: "Two-player grid game with a win checker.",
    code: `def print_board(board):
    for row in board:
        print(" | ".join(row))
        print("-" * 9)

def check_winner(board):
    lines = list(board) + [[board[r][c] for r in range(3)] for c in range(3)]
    lines.append([board[i][i] for i in range(3)])
    lines.append([board[i][2 - i] for i in range(3)])
    for line in lines:
        if line[0] != " " and line[0] == line[1] == line[2]:
            return line[0]
    return None

def tic_tac_toe():
    board = [[" "] * 3 for _ in range(3)]
    player = "X"
    print("=== TIC-TAC-TOE ===")
    for turn in range(9):
        print_board(board)
        try:
            row = int(input(f"Player {player}, row (0-2): "))
            col = int(input(f"Player {player}, col (0-2): "))
        except ValueError:
            print("Invalid input!")
            continue
        if not (0 <= row < 3 and 0 <= col < 3) or board[row][col] != " ":
            print("Cell unavailable!")
            continue
        board[row][col] = player
        winner = check_winner(board)
        if winner:
            print_board(board)
            print(f"Player {winner} wins!")
            return
        player = "O" if player == "X" else "X"
    print_board(board)
    print("It's a tie!")

tic_tac_toe()`,
  },
];

export const GAME_RUBRIC: string[] = [
  "Game runs without errors",
  "Scoring system implemented",
  "Difficulty progression works",
  "Input validation present",
  "Game over or restart logic",
  "Code is organised with functions",
  "Comments and docstrings added",
  "User experience is polished",
];
