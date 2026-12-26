import { useState } from "react";
import { useAppStore } from "../store/appStore";
import CodeEditor from "../components/CodeEditor";
import ProgressBar from "../components/ProgressBar";
import ConfettiBurst from "../components/ConfettiBurst";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import { runPythonCode } from "../utils/pyodide";
import { playSuccessSound, vibrate } from "../utils/feedback";

const BOSS_LEVELS = [
  {
    title: "Game Maker Studio",
    description: "Choose a template to build a complete Python game",
    instruction:
      "Select one of the templates below to populate the editor with starter code. Then modify and run it!",
  },
  {
    title: "Add Scoring",
    description: "Implement a scoring system for your game",
    instruction:
      "Add a variable to track score and display it. The score should increase when the player succeeds.",
  },
  {
    title: "Add Difficulty",
    description: "Make your game progressively harder",
    instruction:
      "Add logic that increases difficulty as the player progresses (e.g., faster speed, fewer chances).",
  },
  {
    title: "Add UI Elements",
    description: "Improve your game with a title screen and game over screen",
    instruction:
      "Add print statements to show a title screen and a game over screen with the final score.",
  },
  {
    title: "Input Handling",
    description: "Polish how the player interacts with your game",
    instruction:
      "Use input() effectively. Add input validation to handle invalid entries gracefully.",
  },
  {
    title: "Add Power-ups",
    description: "Create special abilities the player can use",
    instruction:
      "Add at least one power-up that gives the player a temporary advantage.",
  },
  {
    title: "High Score System",
    description: "Save and display high scores",
    instruction:
      "Store the high score in a variable. Display it at the start of each game. Update it when beaten.",
  },
  {
    title: "Sound Effects (ASCII)",
    description: "Add visual feedback for game events",
    instruction:
      "Add ASCII art or special characters that appear for key events (score, game over, power-up).",
  },
  {
    title: "Polish & Refactor",
    description: "Clean up your code and add comments",
    instruction:
      "Refactor your code into functions. Add docstrings and comments explaining each part.",
  },
  {
    title: "👾 Boss Judge",
    description: "Submit your final project for evaluation",
    instruction:
      "Your final game will be evaluated against the rubric below. Complete all checks to defeat the boss!",
  },
];

const TEMPLATES = [
  {
    label: "Number Guesser",
    code: `import random

def number_guesser():
    number = random.randint(1, 100)
    attempts = 0
    print("=== NUMBER GUESSER ===")
    print("Guess a number between 1 and 100")
    
    while True:
        try:
            guess = int(input("Your guess: "))
            attempts += 1
            if guess < number:
                print("Too low!")
            elif guess > number:
                print("Too high!")
            else:
                print(f"Correct! You got it in {attempts} attempts!")
                break
        except ValueError:
            print("Please enter a valid number")

number_guesser()`,
  },
  {
    label: "Text Adventure",
    code: `# Text Adventure
def start_adventure():
    print("=== TEXT ADVENTURE ===")
    print("You wake up in a mysterious room.")
    choice = input("Do you go LEFT or RIGHT? ").lower()
    
    if choice == "left":
        print("You find a treasure chest! You Win!")
    elif choice == "right":
        print("A dragon appears! Game Over!")
    else:
        print("You wander aimlessly...")

start_adventure()`,
  },
  {
    label: "RPS",
    code: `import random

def rock_paper_scissors():
    choices = ["rock", "paper", "scissors"]
    score = 0
    
    print("=== ROCK PAPER SCISSORS ===")
    for round in range(5):
        player = input("Rock, Paper, or Scissors? ").lower()
        if player not in choices:
            print("Invalid choice!")
            continue
        computer = random.choice(choices)
        print(f"Computer chose: {computer}")
        
        if player == computer:
            print("Tie!")
        elif (
            (player == "rock" and computer == "scissors") or
            (player == "paper" and computer == "rock") or
            (player == "scissors" and computer == "paper")
        ):
            print("You win!")
            score += 1
        else:
            print("You lose!")
    
    print(f"Final score: {score}/5")

rock_paper_scissors()`,
  },
  {
    label: "Quiz Game",
    code: `def quiz_game():
    questions = [
        {"q": "What is 2+2?", "a": "4"},
        {"q": "What color is the sky?", "a": "blue"},
        {"q": "Is Python a snake?", "a": "yes"},
    ]
    score = 0
    
    print("=== QUIZ GAME ===")
    for i, q in enumerate(questions, 1):
        answer = input(f"Q{i}: {q['q']} ").lower()
        if answer == q['a']:
            print("Correct!")
            score += 1
        else:
            print(f"Wrong! Answer: {q['a']}")
    
    print(f"Final score: {score}/{len(questions)}")

quiz_game()`,
  },
  {
    label: "Tic-Tac-Toe",
    code: `def print_board(board):
    for row in board:
        print(" | ".join(row))
        print("-" * 9)

def check_winner(board):
    for row in board:
        if row[0] == row[1] == row[2] != " ":
            return row[0]
    for col in range(3):
        if board[0][col] == board[1][col] == board[2][col] != " ":
            return board[0][col]
    if board[0][0] == board[1][1] == board[2][2] != " ":
        return board[0][0]
    if board[0][2] == board[1][1] == board[2][0] != " ":
        return board[0][2]
    return None

def tic_tac_toe():
    board = [[" "]*3 for _ in range(3)]
    player = "X"
    
    print("=== TIC-TAC-TOE ===")
    for turn in range(9):
        print_board(board)
        try:
            row = int(input(f"Player {player}, row (0-2): "))
            col = int(input(f"Player {player}, col (0-2): "))
            if board[row][col] != " ":
                print("Cell taken!")
                continue
            board[row][col] = player
            winner = check_winner(board)
            if winner:
                print_board(board)
                print(f"Player {winner} wins!")
                return
            player = "O" if player == "X" else "X"
        except (ValueError, IndexError):
            print("Invalid input!")
    
    print_board(board)
    print("It's a tie!")

tic_tac_toe()`,
  },
];

const BOSS_RUBRIC = [
  "Game runs without errors",
  "Scoring system implemented",
  "Difficulty progression works",
  "Input validation present",
  "Game over / restart logic",
  "Code is organized with functions",
  "Comments and docstrings added",
  "User experience is polished",
];

export function Boss() {
  const { bossLevel, setBossLevel, completeBossLevel, appendBossCode } =
    useAppStore();
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rubricChecks, setRubricChecks] = useState<boolean[]>(
    Array(BOSS_RUBRIC.length).fill(false),
  );
  const [defeated, setDefeated] = useState(bossLevel.defeated);

  const level = bossLevel.currentBossLevel;
  const brief = BOSS_LEVELS[level - 1];

  const handleRun = async () => {
    if (running || !code.trim()) return;
    setRunning(true);
    setError(null);
    setOutput("");
    const result = await runPythonCode(code);
    setOutput(result.output);
    setError(result.error);
    setRunning(false);
  };

  const handleCompleteLevel = () => {
    if (level >= 10 && !rubricChecks.every(Boolean)) return;
    appendBossCode(code);
    if (level >= 10) {
      if (bossLevel.defeated) return;
      setShowConfetti(true);
      setDefeated(true);
      playSuccessSound();
      vibrate([20, 60, 30]);
      setTimeout(() => setShowConfetti(false), 2500);
    } else {
      playSuccessSound();
      vibrate(12);
    }
    completeBossLevel();
  };

  const handleExportPy = () => {
    const blob = new Blob([bossLevel.bossProjectCode || code], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "boss_project.py";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <ConfettiBurst active={showConfetti} />

      <PageHeader
        eyebrow="Capstone"
        title="Boss Level"
        subtitle="Build a real Python project across 10 levels. Pick a template at level 1, then level up your game one feature at a time."
        actions={<span className="tag tag-boss">Level {level}/10</span>}
      />

      <div className="card">
        <ProgressBar
          value={level}
          max={10}
          label={`Boss progress · level ${level} of 10`}
          color="var(--danger)"
        />
      </div>

      <div className="level-grid" role="group" aria-label="Boss levels">
        {Array.from({ length: 10 }, (_, i) => {
          const n = i + 1;
          const cls = `level-btn${level === n ? " is-active" : ""}${
            bossLevel.defeated || n < level ? " is-defeated" : ""
          }`;
          return (
            <button
              key={n}
              type="button"
              className={cls}
              onClick={() => setBossLevel(n)}
              aria-current={level === n ? "step" : undefined}
            >
              {bossLevel.defeated || n < level ? (
                <Icon name="check" size={14} />
              ) : (
                n
              )}
            </button>
          );
        })}
      </div>

      <div className="boss-sections">
        <section className="card">
          <h2 className="boss-brief-title">{brief.title}</h2>
          <p className="boss-brief-desc">{brief.description}</p>
          <p className="boss-instruction">
            <Icon name="bulb" size={16} />
            <span>{brief.instruction}</span>
          </p>
        </section>

        {level === 1 && (
          <div className="template-row">
            {TEMPLATES.map((t) => (
              <button
                key={t.label}
                type="button"
                className="btn btn-outline"
                onClick={() => setCode(t.code)}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        <section className="card">
          <div className="section-head">
            <h2 className="section-title">Your project code</h2>
            <span className="section-note">Python · runs in your browser</span>
          </div>
          <CodeEditor
            code={code}
            onChange={setCode}
            minHeight="220px"
            ariaLabel="Boss project code editor"
          />
          <div className="challenge-actions" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleRun}
              disabled={running || !code.trim()}
            >
              <Icon name="play" size={15} />
              {running ? "Running…" : "Run project"}
            </button>
            {level < 10 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCompleteLevel}
                disabled={!code.trim()}
              >
                <Icon name="check" size={15} />
                Complete level (+200 XP)
              </button>
            )}
            {(bossLevel.bossProjectCode || code) && (
              <button
                type="button"
                className="btn btn-ghost push-right"
                onClick={handleExportPy}
              >
                <Icon name="download" size={15} />
                Export .py
              </button>
            )}
          </div>
        </section>

        {(output || error) && (
          <div className={`output-block${error ? " is-error" : ""}`}>
            <p className="output-label">{error ? "Error" : "Output"}</p>
            <pre>{error || output}</pre>
          </div>
        )}

        {level === 10 && (
          <section className="card">
            <h3 className="rubric-title">Boss judge rubric</h3>
            <div className="rubric-list">
              {BOSS_RUBRIC.map((item, i) => (
                <label
                  key={item}
                  className={`rubric-item${rubricChecks[i] ? " is-checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={rubricChecks[i]}
                    onChange={() =>
                      setRubricChecks((prev) => {
                        const next = [...prev];
                        next[i] = !next[i];
                        return next;
                      })
                    }
                  />
                  {item}
                </label>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-block"
              style={{ marginTop: 14 }}
              onClick={handleCompleteLevel}
              disabled={!rubricChecks.every(Boolean) || bossLevel.defeated}
            >
              <Icon name="trophy" size={16} />
              {bossLevel.defeated ? "Boss defeated" : "Defeat the boss"}
            </button>
          </section>
        )}

        {(defeated || bossLevel.defeated) && (
          <section className="card defeat-card">
            <p className="defeat-title">Boss defeated</p>
            <p className="defeat-text">
              Your final project is complete. +200 XP earned and a badge waiting
              in your profile.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleExportPy}
            >
              <Icon name="download" size={15} />
              Export .py
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
