import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { heritageQuiz } from '../../data/heritageQuiz';
import { Heading } from '../ui/Heading';
import SourceLinks from '../ui/SourceLinks';
import { Text } from '../ui/Text';

export default function HeritageQuiz() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const question = heritageQuiz[index];

  const reset = () => {
    setIndex(0);
    setChoice(null);
    setSubmitted(false);
    setScore(0);
  };

  const isCorrect = question ? choice === question.answer : false;

  return (
    <section id="heritage-quiz" className="quiz-panel mt-12 max-w-3xl">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
        Heritage quiz
      </p>
      <Heading level={2} className="mb-2">
        A little Angeles history
      </Heading>
      <Text size="sm" measure className="mb-6 text-ink-muted">
        An initial collection of three source-checked heritage questions.
        Sources reviewed <span className="tabular-nums">19 November 2026</span>.
      </Text>
      {!question ? (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-rule pt-6"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Quiz complete
          </p>
          <p className="mt-2 font-display text-xl font-bold tabular-nums text-ink">
            You answered {score} of {heritageQuiz.length} correctly.
          </p>
          <Text size="sm" measure className="my-4">
            Keep exploring the heritage records and their sources.
          </Text>
          <button
            type="button"
            className="action-button action-button-md"
            onClick={reset}
          >
            Try again
          </button>
        </div>
      ) : (
        <form
          onSubmit={event => {
            event.preventDefault();
            if (choice === null || submitted) return;
            setSubmitted(true);
            if (choice === question.answer) setScore(value => value + 1);
          }}
        >
          <fieldset disabled={submitted} className="border-t border-rule pt-6">
            <legend className="mb-4 block w-full">
              <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.08em] tabular-nums text-ink-muted">
                Question {index + 1} of {heritageQuiz.length}
              </span>
              <span className="font-display text-lg font-semibold leading-[1.35] text-ink">
                {question.question}
              </span>
            </legend>
            <div className="space-y-3">
              {question.choices.map((answer, answerIndex) => (
                <label key={answer} className="quiz-choice">
                  <input
                    type="radio"
                    name={question.id}
                    checked={choice === answerIndex}
                    onChange={() => setChoice(answerIndex)}
                  />
                  <span>{answer}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {!submitted && (
            <button
              type="submit"
              className="action-button action-button-md mt-5"
              disabled={choice === null}
            >
              Check answer
            </button>
          )}
          {submitted && (
            <>
              <div
                role="status"
                aria-live="polite"
                className={`notice mt-5 p-4 sm:p-5 ${
                  isCorrect ? 'notice-success' : 'notice-error'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle2
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                    {isCorrect ? 'Correct' : 'Incorrect'}
                  </p>
                </div>
                <p className="mt-2 font-semibold">
                  {isCorrect
                    ? 'That’s right.'
                    : `The answer is ${question.choices[question.answer]}.`}
                </p>
                <p className="mt-1.5 text-sm">{question.explanation}</p>
                <SourceLinks ids={question.sourceIds} />
              </div>
              <button
                type="button"
                className="action-button action-button-md mt-5"
                onClick={() => {
                  setIndex(value => value + 1);
                  setChoice(null);
                  setSubmitted(false);
                }}
              >
                {index === heritageQuiz.length - 1
                  ? 'See your results'
                  : 'Next question'}
              </button>
            </>
          )}
        </form>
      )}
    </section>
  );
}
