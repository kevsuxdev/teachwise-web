import { CalendarIcon } from "@/components/icons/calendar.icon";
import { Card } from "@/components/ui/card.component";
import { ClassRow } from "@/features/dashboard/components/class-row.component";
import type { ClassesInPeriod } from "@/features/dashboard/services/class-group.service";
import { formatDateRange } from "@/lib/format-date";

type ClassGroupProps = ClassesInPeriod & { subjectTones: Map<string, string> };

export function ClassGroup({
  academicPeriod,
  classes,
  subjectTones,
}: ClassGroupProps) {
  return (
    <Card className="@container">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-border px-5 py-4 sm:px-6">
        <h2 className="min-w-0 font-semibold break-words">
          {academicPeriod.name}
        </h2>
        <p className="flex items-center gap-2 text-sm text-muted">
          <CalendarIcon className="size-4 shrink-0" />
          {formatDateRange(academicPeriod.startsOn, academicPeriod.endsOn)}
        </p>
      </div>
      <ul className="divide-y divide-border">
        {classes.map(({ id, ...classDetails }) => (
          <ClassRow
            key={id}
            {...classDetails}
            toneClassName={subjectTones.get(classDetails.subject.id)}
          />
        ))}
      </ul>
    </Card>
  );
}
