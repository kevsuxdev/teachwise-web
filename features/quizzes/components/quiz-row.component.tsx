import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubjectTag } from "@/features/classes/components/subject-tag.component";
import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import { formatCount } from "@/lib/format-count";
import { formatMoment } from "@/lib/format-date";

export const QUIZ_COLUMNS =
  "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_6.5rem_5rem_12rem]";

type QuizRowProps = QuizSummary & { timeZone: string };

export function QuizRow({
  id,
  title,
  subject,
  questionCount,
  totalPoints,
  updatedAt,
  timeZone,
}: QuizRowProps) {
  return (
    <ListRow className={QUIZ_COLUMNS}>
      <h3 className="min-w-0 text-base font-medium break-words">
        <RowLink href={`/quizzes/${id}`}>{title}</RowLink>
      </h3>
      <p className="min-w-0 break-words text-muted empty:hidden @3xl:text-foreground @3xl:empty:block">
        {subject && (
          <>
            <span className="sr-only">Subject: </span>
            <SubjectTag {...subject} />
          </>
        )}
      </p>
      <p className="text-muted tabular-nums @3xl:justify-self-end">
        {questionCount}
        <span className="@3xl:sr-only">
          {questionCount === 1 ? " question" : " questions"}
        </span>
      </p>
      <p className="text-muted tabular-nums @3xl:justify-self-end">
        {formatCount(totalPoints, "point")}
      </p>
      <p className="text-muted @3xl:justify-self-end">
        <span className="@3xl:sr-only">Changed </span>
        {formatMoment(updatedAt, timeZone)}
      </p>
    </ListRow>
  );
}
