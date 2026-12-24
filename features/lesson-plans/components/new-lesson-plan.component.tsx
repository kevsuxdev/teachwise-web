import { Card } from "@/components/ui/card.component";
import { TextLink } from "@/components/ui/text-link.component";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";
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
      <p className="mb-5 break-words text-muted">
        {notice ?? (
          <>
            Start from scratch{IS_ASSISTANT_LOCKED ? " or " : ", "}
            <TextLink href="/lesson-plans/templates">use a template</TextLink>
            {!IS_ASSISTANT_LOCKED && (
              <>
                {" "}
                or let the{" "}
                <TextLink href={createRecordPath("/assistant", classId)}>
                  AI assistant
                </TextLink>{" "}
                write a first draft
              </>
            )}
            .
          </>
        )}
      </p>
      <Card className="p-5 sm:p-6">
        <LessonPlanForm
          classes={items}
          start={start}
          defaultClassId={classId}
        />
      </Card>
    </>
  );
}
