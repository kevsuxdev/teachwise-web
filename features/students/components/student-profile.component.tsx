import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageColumns } from "@/components/shared/page-columns.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { StudentHistoryCard } from "@/features/attendance/components/student-history-card.component";
import { StudentGrade } from "@/features/gradebook/components/student-grade.component";
import { StudentResults } from "@/features/reports/components/student-results.component";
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
      <p className="mb-4 text-sm print:hidden">
        <TextLink href={`/classes/${classId}/students`}>All students</TextLink>
      </p>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="min-w-0 text-xl font-semibold tracking-tight break-words">
          {getListedName(student)}
        </h2>
        {student.archivedAt && (
          <ActionButton
            variant="secondary"
            pendingLabel="Restoring…"
            action={restoreStudent.bind(null, classId, studentId)}
          >
            Put back in class
          </ActionButton>
        )}
      </div>
      <PageColumns
        aside={
          <>
            <Suspense
              fallback={<CardSkeleton label="Loading the attendance" />}
            >
              <StudentHistoryCard classId={classId} studentId={studentId} />
            </Suspense>
            <Card className="print:hidden">
              <CardHeader title="Details" />
              <StudentDetailsForm classId={classId} student={student} />
            </Card>
          </>
        }
      >
        <Suspense fallback={<CardSkeleton label="Loading the grade" />}>
          <StudentGrade classId={classId} studentId={studentId} />
        </Suspense>
        <Suspense fallback={<CardSkeleton label="Loading the results" />}>
          <StudentResults classId={classId} studentId={studentId} />
        </Suspense>
      </PageColumns>
    </>
  );
}
