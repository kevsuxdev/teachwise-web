import { Suspense } from "react";
import { CopyIcon } from "@/components/icons/copy.icon";
import { PrintIcon } from "@/components/icons/print.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { AiAssistedBadge } from "@/components/shared/ai-assisted-badge.component";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageColumns } from "@/components/shared/page-columns.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { getClasses } from "@/features/classes/services/class.service";
import { removeLessonPlan } from "@/features/lesson-plans/actions/lesson-plan.action";
import { LessonPlanForm } from "@/features/lesson-plans/components/lesson-plan-form.component";
import { LessonStatus } from "@/features/lesson-plans/components/lesson-status.component";
import { TemplateButton } from "@/features/lesson-plans/components/template-button.component";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { AttachedResources } from "@/features/resources/components/attached-resources.component";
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
      <PageHeader
        title={lessonPlan.title}
        description={
          <span className="flex flex-wrap gap-2">
            <LessonStatus status={lessonPlan.status} />
            {lessonPlan.isAiAssisted && <AiAssistedBadge />}
          </span>
        }
        action={
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/lesson-plans/${id}/print`} variant="secondary">
              <PrintIcon className="size-5 shrink-0" />
              Print or PDF
            </ButtonLink>
            <ButtonLink
              href={`/lesson-plans/new?from=${id}`}
              variant="secondary"
            >
              <CopyIcon className="size-5 shrink-0" />
              Duplicate
            </ButtonLink>
            <TemplateButton lessonPlan={lessonPlan} />
            <ConfirmButton
              variant="secondary-danger"
              title={`Delete ${lessonPlan.title}?`}
              description="This lesson plan will be deleted for good. This can’t be undone. Its attached files stay in your resources."
              confirmLabel="Delete lesson plan"
              pendingLabel="Deleting…"
              action={removeLessonPlan.bind(null, id)}
            >
              <TrashIcon className="size-5 shrink-0" />
              Delete
            </ConfirmButton>
          </div>
        }
      />
      {lessonPlan.isAiAssisted && lessonPlan.status === "draft" && (
        <p className="mb-5 text-pretty text-muted">
          AI wrote the first version of this lesson and can get things wrong.
          Check and edit it, then mark it as ready.
        </p>
      )}
      <PageColumns
        aside={
          <Suspense
            fallback={<CardSkeleton label="Loading the attached files" />}
          >
            <AttachedResources target={{ type: "lesson-plan", id }} />
          </Suspense>
        }
      >
        <Card className="p-5 sm:p-6">
          <LessonPlanForm
            classes={
              isListed ? classes.items : [lessonPlan.class, ...classes.items]
            }
            lessonPlan={lessonPlan}
          />
        </Card>
      </PageColumns>
    </>
  );
}
