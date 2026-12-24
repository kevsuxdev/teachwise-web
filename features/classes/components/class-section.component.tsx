import { Badge } from "@/components/ui/badge.component";
import { ClassListRow } from "@/features/classes/components/class-list-row.component";
import {
  getPeriodStatus,
  type ClassesInPeriod,
} from "@/features/classes/services/class-group.service";
import { formatDateRange } from "@/lib/format-date";

type ClassSectionProps = ClassesInPeriod & {
  subjectTones: Map<string, string>;
  today: string;
};

export function ClassSection({
  academicPeriod,
  classes,
  subjectTones,
  today,
}: ClassSectionProps) {
  const { id, name, startsOn, endsOn } = academicPeriod;
  const headingId = `period-${id}`;
  const status = getPeriodStatus(academicPeriod, today);

  return (
    <section aria-labelledby={headingId}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border bg-background px-5 py-3 text-sm sm:px-6">
        <h2 id={headingId} className="min-w-0 font-semibold break-words">
          {name}
        </h2>
        <Badge tone={status === "Current" ? "success" : "neutral"}>
          {status}
        </Badge>
        <p className="text-muted sm:ml-auto">
          {formatDateRange(startsOn, endsOn)}
        </p>
      </div>
      <ul className="divide-y divide-border">
        {classes.map((classDetails) => (
          <ClassListRow
            key={classDetails.id}
            {...classDetails}
            toneClassName={subjectTones.get(classDetails.subject.id)}
          />
        ))}
      </ul>
    </section>
  );
}
