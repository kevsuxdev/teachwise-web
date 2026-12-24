import { ActionButton } from "@/components/ui/action-button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { restoreStudent } from "@/features/students/actions/student.action";
import { StudentDetailsForm } from "@/features/students/components/student-details-form.component";
import { getListedName } from "@/features/students/services/student-name.service";
import { getStudent } from "@/features/students/services/student.service";
import { requireRecordId } from "@/lib/record-id";

type StudentProfileProps = Pick<
  PageProps<"/classes/[classId]/students/[studentId]">,
  "params"
>;

export async function StudentProfile({ params }: StudentProfileProps) {
  const { classId, studentId } = await params;
  const student = await getStudent(
    requireRecordId(classId),
    requireRecordId(studentId),
  );

  return (
    <>
      <p className="mb-4 text-sm">
        <TextLink href={`/classes/${classId}/students`}>All students</TextLink>
      </p>
      <Card className="max-w-3xl">
        <CardHeader title={getListedName(student)}>
          {student.archivedAt && (
            <ActionButton
              variant="secondary"
              pendingLabel="Restoring…"
              action={restoreStudent.bind(null, classId, studentId)}
            >
              Put back in class
            </ActionButton>
          )}
        </CardHeader>
        <StudentDetailsForm classId={classId} student={student} />
      </Card>
    </>
  );
}
