import { ListColumns } from "@/components/shared/list-columns.component";
import { ListRow } from "@/components/shared/list-row.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { RowLink } from "@/components/ui/row-link.component";
import { removeStudent } from "@/features/students/actions/student.action";
import { getListedName } from "@/features/students/services/student-name.service";
import type { Student } from "@/features/students/types/student.type";

const STUDENT_COLUMNS = "@3xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_5rem]";

type StudentListProps = { classId: string; students: Student[] };

export function StudentList({ classId, students }: StudentListProps) {
  return (
    <>
      <ListColumns className={STUDENT_COLUMNS}>
        <span>Name</span>
        <span>Student number</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {students.map((student) => {
          const { id, firstName, lastName, studentNumber } = student;

          return (
            <ListRow
              key={id}
              isCompact
              className={`grid-cols-[minmax(0,1fr)_auto] ${STUDENT_COLUMNS}`}
            >
              <div className="min-w-0 @3xl:contents">
                <h3 className="min-w-0 text-base break-words">
                  <RowLink href={`/classes/${classId}/students/${id}`}>
                    {getListedName(student)}
                  </RowLink>
                </h3>
                <p className="break-all text-muted tabular-nums">
                  {studentNumber && (
                    <>
                      <span className="sr-only">Student number: </span>
                      {studentNumber}
                    </>
                  )}
                </p>
              </div>
              <div className="relative -mr-3 justify-self-end">
                <ConfirmButton
                  variant="quiet-danger"
                  label={`Remove ${firstName} ${lastName}`}
                  title={`Remove ${firstName} ${lastName}?`}
                  description="They will leave this class list. If they have scores or attendance, those are kept and you can put them back later."
                  confirmLabel="Remove student"
                  pendingLabel="Removing…"
                  action={removeStudent.bind(null, classId, id)}
                >
                  Remove
                </ConfirmButton>
              </div>
            </ListRow>
          );
        })}
      </ul>
    </>
  );
}
