import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubjectTag } from "@/features/classes/components/subject-tag.component";
import {
  DIFFICULTY_LABELS,
  QUESTION_LABELS,
  type Question,
} from "@/features/questions/types/question.type";
import { formatCount } from "@/lib/format-count";
import { getPlainText } from "@/lib/markdown";

export const QUESTION_COLUMNS =
  "@3xl:grid-cols-[minmax(0,6fr)_minmax(0,2fr)_minmax(0,2fr)_5rem]";

export function QuestionRow({
  id,
  type,
  difficulty,
  topic,
  prompt,
  points,
  subject,
}: Question) {
  return (
    <ListRow className={QUESTION_COLUMNS}>
      <div className="min-w-0">
        <h3 className="line-clamp-2 text-base font-medium break-words">
          <RowLink href={`/quizzes/questions/${id}`}>
            {getPlainText(prompt)}
          </RowLink>
        </h3>
        {topic && (
          <p className="break-words text-muted">
            <span className="sr-only">Topic: </span>
            {topic}
          </p>
        )}
      </div>
      <p className="text-muted">
        <span className="sr-only">Type: </span>
        <span className="@3xl:text-foreground">{QUESTION_LABELS[type]}</span>
        {difficulty && (
          <span className="before:content-['_·_'] @3xl:block @3xl:before:content-none">
            <span className="sr-only">, difficulty: </span>
            {DIFFICULTY_LABELS[difficulty]}
          </span>
        )}
      </p>
      <p className="min-w-0 break-words text-muted empty:hidden @3xl:empty:block">
        {subject && (
          <>
            <span className="sr-only">Subject: </span>
            <SubjectTag {...subject} />
          </>
        )}
      </p>
      <p className="text-muted tabular-nums @3xl:justify-self-end">
        {formatCount(points, "point")}
      </p>
    </ListRow>
  );
}
