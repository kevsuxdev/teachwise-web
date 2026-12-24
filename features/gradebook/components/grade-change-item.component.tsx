import { describeGradeChange } from "@/features/gradebook/services/grade-change-text.service";
import type { GradeChange } from "@/features/gradebook/types/gradebook.type";
import { formatMoment } from "@/lib/format-date";

type GradeChangeItemProps = GradeChange & { timeZone: string };

export function GradeChangeItem({
  details,
  createdAt,
  timeZone,
}: GradeChangeItemProps) {
  const { title, changes } = describeGradeChange(details);

  return (
    <li className="px-5 py-3.5 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <p className="min-w-0 font-medium break-words">{title}</p>
        <time dateTime={createdAt} className="text-sm text-muted">
          {formatMoment(createdAt, timeZone)}
        </time>
      </div>
      {changes.map(({ label, before, after }) => (
        <p key={label} className="text-sm break-words text-muted">
          {label}: from {before} to{" "}
          <span className="text-foreground">{after}</span>
        </p>
      ))}
    </li>
  );
}
