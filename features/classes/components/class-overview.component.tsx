import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassAssessments } from "@/features/assessments/components/class-assessments.component";
import { getClass } from "@/features/classes/services/class.service";
import { ClassLessonPlans } from "@/features/lesson-plans/components/class-lesson-plans.component";
import { requireRecordId } from "@/lib/record-id";

type ClassOverviewProps = Pick<PageProps<"/classes/[classId]">, "params">;

export async function ClassOverview({ params }: ClassOverviewProps) {
  const id = requireRecordId((await params).classId);
  const { description } = await getClass(id);

  return (
    <>
      {description && (
        <p className="mb-6 max-w-prose break-words whitespace-pre-line">
          {description}
        </p>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Suspense fallback={<CardSkeleton label="Loading the assessments" />}>
          <ClassAssessments classId={id} />
        </Suspense>
        <Suspense fallback={<CardSkeleton label="Loading the lesson plans" />}>
          <ClassLessonPlans classId={id} />
        </Suspense>
      </div>
    </>
  );
}
