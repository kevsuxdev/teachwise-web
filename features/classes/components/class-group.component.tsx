import { CalendarIcon } from "@/components/icons/calendar.icon";
import { Badge } from "@/components/ui/badge.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ClassRow } from "@/features/classes/components/class-row.component";
import type { ClassesInPeriod } from "@/features/classes/services/class-group.service";
import { formatDateRange } from "@/lib/format-date";

type ClassGroupProps = ClassesInPeriod & {
  subjectTones: Map<string, string>;
  isCurrent?: boolean;
  isSample?: boolean;
};

export function ClassGroup({
  academicPeriod,
  classes,
  subjectTones,
  isCurrent = false,
  isSample = false,
}: ClassGroupProps) {
  return (
    <Card className="@container overflow-hidden">
      <CardHeader title={academicPeriod.name}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {isCurrent && <Badge>Current</Badge>}
          <p className="flex items-center gap-2 text-sm text-muted">
            <CalendarIcon className="size-4 shrink-0" />
            {formatDateRange(academicPeriod.startsOn, academicPeriod.endsOn)}
          </p>
        </div>
      </CardHeader>
      <ul className="divide-y divide-border">
        {classes.map(({ id, archivedAt, ...classDetails }) => (
          <ClassRow
            key={id}
            {...classDetails}
            isArchived={archivedAt !== null}
            href={isSample ? undefined : `/classes/${id}`}
            toneClassName={subjectTones.get(classDetails.subject.id)}
          />
        ))}
      </ul>
    </Card>
  );
}
