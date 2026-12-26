import { useId, useState } from "react";
import Icon from "./Icon";
import { playSuccessSound, vibrate } from "../utils/feedback";

type QuestionType = "mcq" | "fill-blank" | "code-output" | "spot-bug";

interface Question {
  type: QuestionType;
  question: string;
  code?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

interface QuizQuestionProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function QuizQuestion({
  question,
  onAnswer,
  disabled = false,
}: QuizQuestionProps) {
  const inputId = useId();
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");

  const useOptions =
    question.type !== "fill-blank" &&
    Boolean(question.options && question.options.length > 0);

  const submitChoice = (option: string) => {
    if (disabled || answered) return;
    const correct = option === question.answer;
    setSelected(option);
    setWasCorrect(correct);
    setAnswered(true);
    if (correct) {
      playSuccessSound();
      vibrate(12);
    }
    onAnswer(correct);
  };

  const submitText = () => {
    if (disabled || answered || !textInput.trim()) return;
    const given =
      question.type === "code-output"
        ? textInput.replace(/\r\n/g, "\n").trim()
        : textInput.trim().toLowerCase();
    const expected =
      question.type === "code-output"
        ? question.answer.replace(/\r\n/g, "\n").trim()
        : question.answer.trim().toLowerCase();
    const correct = given === expected;
    setWasCorrect(correct);
    setAnswered(true);
    if (correct) {
      playSuccessSound();
      vibrate(12);
    }
    onAnswer(correct);
  };

  return (
    <section className="card quiz-card">
      <p className="quiz-question-text">{question.question}</p>

      {question.code && <pre className="code-block">{question.code}</pre>}

      {useOptions ? (
        <div className="quiz-options" role="group" aria-label="Answer choices">
          {question.options!.map((option, i) => {
            const isAnswer = option === question.answer;
            const isSelected = option === selected;
            let stateClass = "";
            if (answered && isAnswer) stateClass = " is-correct";
            else if (answered && isSelected) stateClass = " is-wrong";
            return (
              <button
                key={`${i}-${option}`}
                type="button"
                className={`quiz-option${stateClass}`}
                onClick={() => submitChoice(option)}
                disabled={disabled || answered}
              >
                <span className="option-key">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{option}</span>
                {answered && isAnswer && <Icon name="check" size={16} />}
                {answered && isSelected && !isAnswer && (
                  <Icon name="x" size={16} />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="quiz-input-row">
          <label className="sr-only" htmlFor={inputId}>
            {question.type === "code-output"
              ? "Type the expected output"
              : "Type your answer"}
          </label>
          <input
            id={inputId}
            type="text"
            className="input"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            disabled={disabled || answered}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitText();
            }}
            placeholder={
              question.type === "code-output"
                ? "Type the expected output…"
                : "Type your answer…"
            }
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={submitText}
            disabled={disabled || answered || !textInput.trim()}
          >
            Check
          </button>
        </div>
      )}

      {answered && (
        <div
          className={`quiz-feedback ${wasCorrect ? "is-correct" : "is-wrong"}`}
          role="status"
        >
          <p className="feedback-title">
            <Icon name={wasCorrect ? "check" : "x"} size={16} />
            {wasCorrect ? "Correct!" : "Not quite."}
          </p>
          {!wasCorrect && (
            <p className="feedback-body">
              Correct answer: <code>{question.answer}</code>
            </p>
          )}
          <p className="feedback-body">{question.explanation}</p>
        </div>
      )}
    </section>
  );
}
