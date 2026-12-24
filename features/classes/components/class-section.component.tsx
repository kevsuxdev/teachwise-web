import { ListSection } from "@/components/shared/list-section.component";
import { PeriodBadge } from "@/features/academic-periods/components/period-badge.component";
import { ClassListRow } from "@/features/classes/components/class-list-row.component";
import type { ClassesInPeriod } from "@/features/classes/services/class-group.service";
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
  return (
    <ListSection
      title={academicPeriod.name}
      badge={<PeriodBadge academicPeriod={academicPeriod} today={today} />}
      note={formatDateRange(academicPeriod.startsOn, academicPeriod.endsOn)}
    >
      {classes.map((classDetails) => (
        <ClassListRow
          key={classDetails.id}
          {...classDetails}
          toneClassName={subjectTones.get(classDetails.subject.id)}
        />
      ))}
    </ListSection>
  );
}
