import { ListSection } from "@/components/shared/list-section.component";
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
  const status = getPeriodStatus(academicPeriod, today);

  return (
    <ListSection
      title={academicPeriod.name}
      badge={
        <Badge tone={status === "Current" ? "success" : "neutral"}>
          {status}
        </Badge>
      }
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
