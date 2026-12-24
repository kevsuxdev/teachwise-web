import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RowLink } from "@/components/ui/row-link.component";
import { AttendanceRate } from "@/features/attendance/components/attendance-rate.component";
import { describeCounts } from "@/features/attendance/services/attendance-text.service";
import type { StudentAttendance } from "@/features/attendance/types/attendance.type";
import { getListedName } from "@/features/students/services/student-name.service";

type StudentTotalsProps = { classId: string; students: StudentAttendance[] };

export function StudentTotals({ classId, students }: StudentTotalsProps) {
  return (
    <ListCard toolbar={<CardHeader title="By student" />}>
      <ul className="divide-y divide-border">
        {students.map(({ student, rate, ...counts }) => (
          <ListRow key={student.id} className="grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h3 className="text-base font-medium break-words">
                <RowLink href={`/classes/${classId}/students/${student.id}`}>
                  {getListedName(student)}
                </RowLink>
              </h3>
              <p className="text-muted tabular-nums">
                {describeCounts(counts)}
              </p>
            </div>
            <p className="text-right font-medium tabular-nums">
              <AttendanceRate rate={rate} />
            </p>
          </ListRow>
        ))}
      </ul>
    </ListCard>
  );
}
