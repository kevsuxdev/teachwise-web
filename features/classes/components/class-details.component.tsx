import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header.component";
import { ClassAssessments } from "@/features/assessments/components/class-assessments.component";
import { getClass } from "@/features/classes/services/class.service";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassLessonPlans } from "@/features/lesson-plans/components/class-lesson-plans.component";
import { StudentRoster } from "@/features/students/components/student-roster.component";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";

type ClassDetailsProps = PageProps<"/classes/[classId]">;

export async function ClassDetails({
  params,
  searchParams,
}: ClassDetailsProps) {
  const id = requireRecordId((await params).classId);
  const page = parsePageNumber((await searchParams).page);
  const { name, section, scheduleNotes, subject, academicPeriod } =
    await getClass(id);
  const subjectName = subject.code
    ? `${subject.name} (${subject.code})`
    : subject.name;

  return (
    <>
      <PageHeader
        title={name}
        description={[section, subjectName, academicPeriod.name, scheduleNotes]
          .filter(Boolean)
          .join(", ")}
      />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Suspense fallback={<CardSkeleton label="Loading the students" />}>
          <StudentRoster classId={id} page={page} />
        </Suspense>
        <div className="flex min-w-0 flex-col gap-6">
          <Suspense fallback={<CardSkeleton label="Loading the assessments" />}>
            <ClassAssessments classId={id} />
          </Suspense>
          <Suspense
            fallback={<CardSkeleton label="Loading the lesson plans" />}
          >
            <ClassLessonPlans classId={id} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
