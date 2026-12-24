import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassAssessments } from "@/features/assessments/components/class-assessments.component";
import { ClassGlance } from "@/features/classes/components/class-glance.component";
import { ClassGlanceSkeleton } from "@/features/classes/components/class-glance-skeleton.component";
import { getClass } from "@/features/classes/services/class.service";
import { ClassLessonPlans } from "@/features/lesson-plans/components/class-lesson-plans.component";
import { requireRecordId } from "@/lib/record-id";

type ClassOverviewProps = Pick<PageProps<"/classes/[classId]">, "params">;

export async function ClassOverview({ params }: ClassOverviewProps) {
  const id = requireRecordId((await params).classId);
  const { description } = await getClass(id);

  return (
    <div className="flex flex-col gap-6">
      {description && (
        <p className="max-w-prose text-pretty break-words whitespace-pre-line text-muted">
          {description}
        </p>
      )}
      <Suspense fallback={<ClassGlanceSkeleton />}>
        <ClassGlance classId={id} />
      </Suspense>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Suspense fallback={<CardSkeleton label="Loading the assessments" />}>
          <ClassAssessments classId={id} />
        </Suspense>
        <Suspense fallback={<CardSkeleton label="Loading the lesson plans" />}>
          <ClassLessonPlans classId={id} />
        </Suspense>
      </div>
    </div>
  );
}
