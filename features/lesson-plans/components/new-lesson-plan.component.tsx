import { Card } from "@/components/ui/card.component";
import { TextLink } from "@/components/ui/text-link.component";
import { ClassRequired } from "@/features/classes/components/class-required.component";
import { getClasses } from "@/features/classes/services/class.service";
import { LessonPlanForm } from "@/features/lesson-plans/components/lesson-plan-form.component";
import { findLessonStart } from "@/features/lesson-plans/services/lesson-start.service";
import { createRecordPath } from "@/lib/create-record-path";

type NewLessonPlanProps = Pick<PageProps<"/lesson-plans/new">, "searchParams">;

export async function NewLessonPlan({ searchParams }: NewLessonPlanProps) {
  const [{ start, classId, notice }, { items }] = await Promise.all([
    searchParams.then(findLessonStart),
    getClasses(),
  ]);

  if (items.length === 0) {
    return (
      <ClassRequired reason="A lesson plan belongs to one of your classes." />
    );
  }

  return (
    <>
      <p className="mb-5 max-w-3xl break-words text-muted">
        {notice ?? (
          <>
            Start from scratch,{" "}
            <TextLink href="/lesson-plans/templates">use a template</TextLink>{" "}
            or let the{" "}
            <TextLink href={createRecordPath("/assistant", classId)}>
              AI assistant
            </TextLink>{" "}
            write a first draft.
          </>
        )}
      </p>
      <Card className="max-w-3xl p-5 sm:p-6">
        <LessonPlanForm
          classes={items}
          start={start}
          defaultClassId={classId}
        />
      </Card>
    </>
  );
}
