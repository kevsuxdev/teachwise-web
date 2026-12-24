import { ListRow } from "@/components/shared/list-row.component";
import { describeGradeChange } from "@/features/gradebook/services/grade-change-text.service";
import type { GradeChange } from "@/features/gradebook/types/gradebook.type";
import { formatMoment } from "@/lib/format-date";

export const GRADE_CHANGE_COLUMNS =
  "@3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_11rem]";

type GradeChangeItemProps = GradeChange & { timeZone: string };

export function GradeChangeItem({
  details,
  createdAt,
  timeZone,
}: GradeChangeItemProps) {
  const { title, changes } = describeGradeChange(details);

  return (
    <ListRow className={`@3xl:items-baseline ${GRADE_CHANGE_COLUMNS}`}>
      <p className="min-w-0 text-base font-medium break-words">{title}</p>
      <div className="min-w-0">
        {changes.map(({ label, before, after }) => (
          <p key={label} className="break-words text-muted">
            {label}: from {before} to{" "}
            <span className="text-foreground">{after}</span>
          </p>
        ))}
      </div>
      <time dateTime={createdAt} className="text-muted @3xl:text-right">
        {formatMoment(createdAt, timeZone)}
      </time>
    </ListRow>
  );
}
