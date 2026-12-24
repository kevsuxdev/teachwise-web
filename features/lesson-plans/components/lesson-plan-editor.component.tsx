import { PageHeader } from "@/components/shared/page-header.component";
import { Card } from "@/components/ui/card.component";
import { getClasses } from "@/features/classes/services/class.service";
import { LessonPlanForm } from "@/features/lesson-plans/components/lesson-plan-form.component";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { requireRecordId } from "@/lib/record-id";

type LessonPlanEditorProps = Pick<
  PageProps<"/lesson-plans/[lessonPlanId]">,
  "params"
>;

export async function LessonPlanEditor({ params }: LessonPlanEditorProps) {
  const id = requireRecordId((await params).lessonPlanId);
  const [lessonPlan, classes] = await Promise.all([
    getLessonPlan(id),
    getClasses(),
  ]);

  const isListed = classes.items.some(
    ({ id: classId }) => classId === lessonPlan.class.id,
  );

  return (
    <>
      <PageHeader title="Edit lesson plan" />
      <Card className="max-w-3xl p-5 sm:p-6">
        <LessonPlanForm
          classes={
            isListed ? classes.items : [lessonPlan.class, ...classes.items]
          }
          lessonPlan={lessonPlan}
        />
      </Card>
    </>
  );
}
