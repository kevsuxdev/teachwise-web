import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeStudent } from "@/features/students/actions/student.action";
import type { Student } from "@/features/students/types/student.type";

type StudentListProps = { classId: string; students: Student[] };

export function StudentList({ classId, students }: StudentListProps) {
  return (
    <ul className="divide-y divide-border">
      {students.map(({ id, firstName, lastName }) => (
        <li
          key={id}
          className="flex items-center justify-between gap-4 py-1.5 pr-2 pl-5 sm:pr-3 sm:pl-6"
        >
          <p className="min-w-0 break-words">
            {lastName}, {firstName}
          </p>
          <ConfirmButton
            variant="quiet"
            label={`Remove ${firstName} ${lastName}`}
            title={`Remove ${firstName} ${lastName}?`}
            description="They will be taken off this class list. Students who already have scores can’t be removed."
            confirmLabel="Remove student"
            pendingLabel="Removing…"
            action={removeStudent.bind(null, classId, id)}
          >
            Remove
          </ConfirmButton>
        </li>
      ))}
    </ul>
  );
}
