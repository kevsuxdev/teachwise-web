import Link from "next/link";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeStudent } from "@/features/students/actions/student.action";
import { getListedName } from "@/features/students/services/student-name.service";
import type { Student } from "@/features/students/types/student.type";

type StudentListProps = { classId: string; students: Student[] };

export function StudentList({ classId, students }: StudentListProps) {
  return (
    <ul className="divide-y divide-border">
      {students.map((student) => {
        const { id, firstName, lastName, studentNumber } = student;

        return (
          <li
            key={id}
            className="relative flex items-center justify-between gap-4 py-1.5 pr-2 pl-5 transition-colors hover:bg-surface/60 sm:pr-3 sm:pl-6"
          >
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
              <Link
                href={`/classes/${classId}/students/${id}`}
                className="break-words after:absolute after:inset-0"
              >
                {getListedName(student)}
              </Link>
              {studentNumber && (
                <p className="text-sm break-all text-muted">{studentNumber}</p>
              )}
            </div>
            <div className="relative">
              <ConfirmButton
                variant="quiet"
                label={`Remove ${firstName} ${lastName}`}
                title={`Remove ${firstName} ${lastName}?`}
                description="They will leave this class list. If they have scores, the scores are kept and you can put them back later."
                confirmLabel="Remove student"
                pendingLabel="Removing…"
                action={removeStudent.bind(null, classId, id)}
              >
                Remove
              </ConfirmButton>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
