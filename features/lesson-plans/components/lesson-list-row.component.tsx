import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { LessonStatus } from "@/features/lesson-plans/components/lesson-status.component";
import type { LessonPlanSummary } from "@/features/lesson-plans/types/lesson-plan.type";
import { formatNearbyDate } from "@/lib/format-date";

export const LESSON_COLUMNS =
  "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_8rem_5rem]";

type LessonListRowProps = LessonPlanSummary & { today: string };

export function LessonListRow({
  id,
  title,
  topic,
  status,
  taughtOn,
  class: { name, section },
  today,
}: LessonListRowProps) {
  return (
    <ListRow className={`grid-cols-[minmax(0,1fr)_auto] ${LESSON_COLUMNS}`}>
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words">
          <RowLink href={`/lesson-plans/${id}`}>{title}</RowLink>
        </h3>
        {topic && (
          <p className="break-words text-muted">
            <span className="sr-only">Topic: </span>
            {topic}
          </p>
        )}
      </div>
      <p className="col-start-1 min-w-0 break-words text-muted @3xl:col-start-auto">
        <span className="sr-only">Class: </span>
        <span className="@3xl:text-foreground">{name}</span>{" "}
        {section && <span className="@3xl:block">{section}</span>}
      </p>
      <p className="col-start-1 text-muted empty:hidden @3xl:col-start-auto @3xl:empty:block">
        {taughtOn && (
          <>
            <span className="sr-only">Date: </span>
            <span className="inline-block first-letter:uppercase">
              {formatNearbyDate(taughtOn, today)}
            </span>
          </>
        )}
      </p>
      <p className="col-start-2 row-start-1 @3xl:col-start-auto @3xl:row-start-auto @3xl:justify-self-end">
        <span className="sr-only">Status: </span>
        <LessonStatus status={status} />
      </p>
    </ListRow>
  );
}
