import { MarkdownText } from "@/components/ui/markdown-text.component";
import { describeAnswer } from "@/features/questions/services/question-text.service";
import type { Question } from "@/features/questions/types/question.type";
import { formatCount } from "@/lib/format-count";
import { getPlainText } from "@/lib/markdown";

export function AnswerKey({ questions }: { questions: Question[] }) {
  return (
    <ol className="flex flex-col gap-5 print:block">
      {questions.map((question, index) => (
        <li
          key={question.id}
          className="grid grid-cols-[1.75rem_minmax(0,1fr)] print:mb-5 print:break-inside-avoid"
        >
          <span aria-hidden className="tabular-nums">
            {index + 1}.
          </span>
          <div className="min-w-0">
            {question.type === "essay" && question.answer ? (
              <MarkdownText text={question.answer} />
            ) : (
              <p className="font-semibold break-words whitespace-pre-line">
                {describeAnswer(question) ?? "No answer written"}
              </p>
            )}
            <p className="line-clamp-2 text-sm break-words text-muted">
              {getPlainText(question.prompt)} (
              {formatCount(question.points, "point")})
            </p>
            {question.explanation && (
              <p className="mt-1 text-sm break-words whitespace-pre-line">
                {question.explanation}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
