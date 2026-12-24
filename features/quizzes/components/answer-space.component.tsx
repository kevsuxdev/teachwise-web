import { getChoiceLetter } from "@/features/questions/services/question-text.service";
import type { Question } from "@/features/questions/types/question.type";

const SHORT_ANSWER_LINES = ["first", "second"];
const ESSAY_LINES = [
  ...SHORT_ANSWER_LINES,
  "third",
  "fourth",
  "fifth",
  "sixth",
];

export function AnswerSpace({ question }: { question: Question }) {
  if (question.type === "multiple-choice") {
    return (
      <ol className="mt-2.5 flex flex-col gap-1.5">
        {question.choices.map((choice, index) => (
          <li key={choice} className="flex gap-2">
            <span aria-hidden className="w-5 shrink-0">
              {getChoiceLetter(index)}.
            </span>
            <span className="min-w-0 break-words">{choice}</span>
          </li>
        ))}
      </ol>
    );
  }

  if (question.type === "true-false") {
    return (
      <p className="mt-2.5 flex gap-8">
        <span>True</span>
        <span>False</span>
      </p>
    );
  }

  const lines = question.type === "essay" ? ESSAY_LINES : SHORT_ANSWER_LINES;

  return (
    <div aria-hidden className="mt-1">
      {lines.map((line) => (
        <span key={line} className="block h-8 border-b border-field-border" />
      ))}
    </div>
  );
}
