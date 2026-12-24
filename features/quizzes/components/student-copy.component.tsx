import { AnswerSpace } from "@/features/quizzes/components/answer-space.component";
import type { Question } from "@/features/questions/types/question.type";
import type { Quiz } from "@/features/quizzes/types/quiz.type";
import { formatCount } from "@/lib/format-count";

const BLANKS = ["Name", "Section", "Date"];

type StudentCopyProps = { quiz: Quiz; questions: Question[] };

export function StudentCopy({ quiz, questions }: StudentCopyProps) {
  return (
    <>
      <div className="mb-6 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2 print:grid-cols-2">
        {BLANKS.map((blank) => (
          <p key={blank} className="flex items-end gap-2">
            {blank}
            <span className="h-6 flex-1 border-b border-field-border" />
          </p>
        ))}
        <p className="flex items-end gap-2">
          Score
          <span className="h-6 flex-1 border-b border-field-border" />
          out of {quiz.totalPoints}
        </p>
      </div>
      {(quiz.instructions || quiz.timeLimitMinutes) && (
        <div className="mb-6 border-y border-border py-4">
          {quiz.instructions && (
            <p className="break-words whitespace-pre-line">
              {quiz.instructions}
            </p>
          )}
          {quiz.timeLimitMinutes && (
            <p className="font-medium">
              Time: {formatCount(quiz.timeLimitMinutes, "minute")}
            </p>
          )}
        </div>
      )}
      <ol className="flex flex-col gap-7 print:block">
        {questions.map((question, index) => (
          <li
            key={question.id}
            className="grid grid-cols-[1.75rem_minmax(0,1fr)] print:mb-7 print:break-inside-avoid"
          >
            <span aria-hidden className="tabular-nums">
              {index + 1}.
            </span>
            <div className="min-w-0">
              <p className="break-words whitespace-pre-line">
                {question.prompt}{" "}
                <span className="text-sm text-muted">
                  ({formatCount(question.points, "point")})
                </span>
              </p>
              <AnswerSpace question={question} />
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
