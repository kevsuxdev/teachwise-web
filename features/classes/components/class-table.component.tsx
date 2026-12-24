import { ListColumns } from "@/components/shared/list-columns.component";
import { CLASS_COLUMNS } from "@/features/classes/components/class-list-row.component";
import { ClassSection } from "@/features/classes/components/class-section.component";
import { groupByAcademicPeriod } from "@/features/classes/services/class-group.service";
import type { Class } from "@/features/classes/types/class.type";

type ClassTableProps = {
  classes: Class[];
  subjectTones: Map<string, string>;
  today: string;
};

export function ClassTable({ classes, subjectTones, today }: ClassTableProps) {
  return (
    <>
      <ListColumns className={CLASS_COLUMNS}>
        <span className="pl-14">Class</span>
        <span>Subject</span>
        <span>Schedule</span>
        <span className="justify-self-end pr-3">Students</span>
      </ListColumns>
      <div>
        {groupByAcademicPeriod(classes).map((group) => (
          <ClassSection
            key={group.academicPeriod.id}
            {...group}
            subjectTones={subjectTones}
            today={today}
          />
        ))}
      </div>
    </>
  );
}
