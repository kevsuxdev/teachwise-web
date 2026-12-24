import { Card } from "@/components/ui/card.component";
import { ClassRequired } from "@/features/classes/components/class-required.component";
import { getClasses } from "@/features/classes/services/class.service";
import { LessonPlanForm } from "@/features/lesson-plans/components/lesson-plan-form.component";
import { findRecordId } from "@/lib/record-id";

type NewLessonPlanProps = Pick<PageProps<"/lesson-plans/new">, "searchParams">;

export async function NewLessonPlan({ searchParams }: NewLessonPlanProps) {
  const [{ classId }, { items }] = await Promise.all([
    searchParams,
    getClasses(),
  ]);

  if (items.length === 0) {
    return (
      <ClassRequired reason="A lesson plan belongs to one of your classes." />
    );
  }

  return (
    <Card className="max-w-3xl p-5 sm:p-6">
      <LessonPlanForm classes={items} defaultClassId={findRecordId(classId)} />
    </Card>
  );
}
