import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { MissedQuestion, QuizQuestion } from "../data/types";
import { chapterTitleOf } from "../data/practice";
import Icon from "./Icon";
import { Button, Pill, ProgressBar, RingProgress } from "./ui";
import { playErrorSound, playSuccessSound, vibrate } from "../utils/feedback";

export interface QuizFinishPayload {
  score: number;
  total: number;
  passed: boolean;
  missed: MissedQuestion[];
  results: (0 | 1)[];
}

interface QuizCardProps {
  questions: QuizQuestion[];
  chapterId: string | null;
  idPrefix?: string;
  passMark?: number;
  onFinish: (payload: QuizFinishPayload) => void;
  onRetry?: () => void;
}

export default function QuizCard({
  questions,
  chapterId,
  idPrefix = "quiz",
  passMark,
  onFinish,
  onRetry,
}: QuizCardProps) {
  const reduce = useReducedMotion();
  const total = questions.length;
  const required = passMark ?? Math.ceil(total * 0.6);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<(0 | 1)[]>([]);
  const [chosenAnswers, setChosenAnswers] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);

  const question = questions[index];
  const correct = useMemo(() => {
    if (!question) return false;
    const norm = (v: string) => v.trim();
    return norm(selected) === norm(question.answer);
  }, [question, selected]);

  if (!question) return null;

  function check() {
    if (!selected.trim() || checked) return;
    setChecked(true);
    setResults((r) => [...r, correct ? 1 : 0]);
    setChosenAnswers((c) => [...c, selected]);
    if (correct) {
      playSuccessSound();
      void vibrate(10);
    } else {
      playErrorSound();
      void vibrate([20, 40, 20]);
    }
  }

  function next() {
    if (index + 1 >= total) {
      const finalResults = results;
      const score = finalResults.reduce<number>((a, b) => a + b, 0);
      const missed: MissedQuestion[] = questions
        .map((q, i) => ({
          q,
          i,
          ok: finalResults[i] === 1,
          chosen: chosenAnswers[i],
        }))
        .filter((x) => !x.ok)
        .map(({ q, i, chosen }) => ({
          id: `${idPrefix}-${round}-${i}`,
          chapterId,
          question: q.question,
          code: q.code,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
          chosen,
          addedAt: new Date().toISOString(),
        }));
      setFinished(true);
      onFinish({
        score,
        total,
        passed: score >= required,
        missed,
        results: finalResults,
      });
      return;
    }
    setIndex((i) => i + 1);
    setSelected("");
    setChecked(false);
  }

  function retry() {
    setIndex(0);
    setSelected("");
    setChecked(false);
    setResults([]);
    setChosenAnswers([]);
    setFinished(false);
    setRound((r) => r + 1);
    onRetry?.();
  }

  if (finished) {
    const score = results.reduce<number>((a, b) => a + b, 0);
    const passed = score >= required;
    return (
      <motion.div
        className="quiz-result card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <RingProgress
          value={(score / total) * 100}
          size={128}
          stroke={11}
          tone={passed ? "success" : "yellow"}
          ariaLabel={`Score ${score} of ${total}`}
        >
          <div className="quiz-ring-text">
            <strong>
              {score}/{total}
            </strong>
            <span>{Math.round((score / total) * 100)}%</span>
          </div>
        </RingProgress>
        <h3>{passed ? "Quiz passed!" : "Almost there"}</h3>
        <p className="quiz-result-sub">
          {passed
            ? "You hit the pass mark. XP has been added to your quest."
            : `You need ${required} of ${total} correct to pass. Review the explanations and try again.`}
        </p>
        <div className="quiz-result-actions">
          <Button
            variant={passed ? "secondary" : "primary"}
            icon="repeat"
            onClick={retry}
          >
            Try again
          </Button>
        </div>
        <div className="quiz-review">
          <h4>Review your answers</h4>
          {questions.map((q, i) => {
            const ok = results[i] === 1;
            return (
              <div
                key={i}
                className={`review-row ${ok ? "review-ok" : "review-bad"}`}
              >
                <span className="review-icon">
                  <Icon name={ok ? "check" : "x"} size={14} />
                </span>
                <div>
                  <p className="review-question">
                    {i + 1}. {q.question}
                  </p>
                  {!ok && (
                    <p className="review-answer">
                      Your answer: <strong>{chosenAnswers[i] || "—"}</strong>
                      <br />
                      Correct: <strong>{q.answer}</strong>
                    </p>
                  )}
                  <p className="review-explanation">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  const isLast = index + 1 >= total;

  return (
    <div className="quiz-card card">
      <div className="quiz-top">
        <div className="quiz-progress-meta">
          <span>
            Question {index + 1} of {total}
          </span>
          <span>
            {results.filter(Boolean).length} correct · pass at {required}
          </span>
        </div>
        <ProgressBar value={index} max={total} height={6} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${round}-${index}`}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
          className="quiz-body"
        >
          <div className="quiz-type-row">
            <Pill tone="accent" icon="target">
              {question.type === "fill-blank"
                ? "Fill in the blank"
                : question.type === "spot-bug"
                  ? "Spot the bug"
                  : question.type === "code-output"
                    ? "Predict output"
                    : "Multiple choice"}
            </Pill>
            <Pill tone="neutral" icon="book">
              {chapterTitleOf(chapterId)}
            </Pill>
          </div>
          <h3 className="quiz-question">{question.question}</h3>
          {question.code && (
            <pre className="code-block quiz-code">
              <code>{question.code}</code>
            </pre>
          )}

          {question.type === "fill-blank" ? (
            <div className="fill-blank">
              <input
                className="text-input"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                disabled={checked}
                placeholder="Type your answer"
                aria-label="Your answer"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (checked) next();
                    else check();
                  }
                }}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          ) : (
            <div
              className="quiz-options"
              role="group"
              aria-label="Answer choices"
            >
              {(question.options ?? []).map((option, i) => {
                const isSelected = selected === option;
                const isAnswer = option === question.answer;
                let stateClass = "";
                if (checked) {
                  if (isAnswer) stateClass = "option-correct";
                  else if (isSelected) stateClass = "option-wrong";
                } else if (isSelected) {
                  stateClass = "option-selected";
                }
                return (
                  <motion.button
                    key={i}
                    type="button"
                    className={`quiz-option ${stateClass}`}
                    onClick={() => !checked && setSelected(option)}
                    disabled={checked}
                    whileTap={reduce ? undefined : { scale: 0.985 }}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="option-text">{option}</span>
                    {checked && isAnswer && (
                      <Icon name="check" size={17} className="option-mark" />
                    )}
                    {checked && isSelected && !isAnswer && (
                      <Icon name="x" size={17} className="option-mark" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}

          <AnimatePresence>
            {checked && (
              <motion.div
                className={`quiz-feedback ${correct ? "feedback-correct" : "feedback-wrong"}`}
                role="status"
                initial={
                  reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }
                }
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="feedback-head">
                  <span className="feedback-icon">
                    <Icon name={correct ? "check" : "x"} size={16} />
                  </span>
                  <strong>{correct ? "Correct!" : "Not quite"}</strong>
                  {!correct && (
                    <span className="feedback-answer">
                      Answer: <code>{question.answer}</code>
                    </span>
                  )}
                </div>
                <p>{question.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="quiz-actions">
        <span className="quiz-actions-hint">
          {!checked
            ? "Select an answer, then check it."
            : correct
              ? "Nice work — keep the streak going."
              : "Read the explanation, then continue."}
        </span>
        {!checked ? (
          <Button
            onClick={check}
            disabled={!selected.trim()}
            icon="check"
            variant="primary"
          >
            Check answer
          </Button>
        ) : (
          <Button
            onClick={next}
            iconRight={isLast ? "trophy" : "arrowRight"}
            variant={correct ? "primary" : "secondary"}
          >
            {isLast ? "See results" : "Next question"}
          </Button>
        )}
      </div>
    </div>
  );
}
