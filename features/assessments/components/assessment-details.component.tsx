import { redirect } from "next/navigation";
import { Suspense } from "react";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { DownloadIcon } from "@/components/icons/download.icon";
import { ListIcon } from "@/components/icons/list.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { DetailList } from "@/components/shared/detail-list.component";
import { PageColumns } from "@/components/shared/page-columns.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Pagination } from "@/components/shared/pagination.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeAssessment } from "@/features/assessments/actions/assessment.action";
import { AssessmentEditor } from "@/features/assessments/components/assessment-editor.component";
import { AssessmentProgress } from "@/features/assessments/components/assessment-progress.component";
import { ScoreForm } from "@/features/assessments/components/score-form.component";
import {
  getAssessment,
  getScores,
} from "@/features/assessments/services/assessment.service";
import { ClassTag } from "@/features/classes/components/class-tag.component";
import { getGradingSetup } from "@/features/gradebook/services/gradebook.service";
import { AttachedResources } from "@/features/resources/components/attached-resources.component";
import { formatDate } from "@/lib/format-date";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";

type AssessmentDetailsProps = PageProps<"/assessments/[assessmentId]">;

export async function AssessmentDetails({
  params,
  searchParams,
}: AssessmentDetailsProps) {
  const id = requireRecordId((await params).assessmentId);
  const page = parsePageNumber((await searchParams).page);
  const [assessment, scores] = await Promise.all([
    getAssessment(id),
    getScores(id, page),
  ]);

  if (scores.items.length === 0 && page > 1) {
    redirect(`/assessments/${id}`);
  }

  const { title, heldOn, maxScore, class: assessedClass } = assessment;
  const { categories } = await getGradingSetup(assessedClass.id);
  const category = categories.find(({ id }) => id === assessment.categoryId);
  const classPath = `/classes/${assessedClass.id}`;

  return (
    <>
      <PageHeader
        back={{ href: classPath, label: <ClassTag {...assessedClass} /> }}
        title={title}
        description={
          <DetailList
            details={[
              {
                label: "Category",
                icon: <ListIcon />,
                value: category?.name,
              },
              {
                label: "Date",
                icon: <CalendarIcon />,
                value: formatDate(heldOn),
              },
              {
                label: "Maximum score",
                icon: <ClipboardIcon />,
                value: `Out of ${maxScore}`,
              },
            ]}
          />
        }
        action={
          <div className="flex flex-wrap gap-3">
            {scores.total > 0 && (
              <a
                href={`/assessments/${id}/export`}
                className={getButtonClassName("secondary")}
              >
                <DownloadIcon className="size-5 shrink-0" />
                Download Excel file
              </a>
            )}
            <AssessmentEditor assessment={assessment} categories={categories} />
            {assessment.recordedCount === 0 && (
              <ConfirmButton
                variant="secondary-danger"
                title={`Delete ${title}?`}
                description="This assessment has no scores yet. Deleting it can’t be undone."
                confirmLabel="Delete assessment"
                pendingLabel="Deleting…"
                action={removeAssessment.bind(null, id, assessedClass.id)}
              >
                <TrashIcon className="size-5 shrink-0" />
                Delete
              </ConfirmButton>
            )}
          </div>
        }
      />
      <PageColumns
        aside={
          <Suspense
            fallback={<CardSkeleton label="Loading the attached files" />}
          >
            <AttachedResources target={{ type: "assessment", id }} />
          </Suspense>
        }
      >
        <Card>
          <CardHeader title="Scores">
            <p className="text-sm text-muted tabular-nums">
              <AssessmentProgress {...assessment} />
            </p>
          </CardHeader>
          {scores.items.length === 0 ? (
            <div className="flex flex-col items-start gap-4 px-5 py-6 sm:px-6">
              <p className="text-muted">
                Add the students of this class, then enter their scores here.
              </p>
              <ButtonLink href={`${classPath}/students`} variant="secondary">
                <PlusIcon className="size-5 shrink-0" />
                Add students
              </ButtonLink>
            </div>
          ) : (
            <ScoreForm key={page} assessmentId={id} scores={scores.items} />
          )}
          <Pagination
            path={`/assessments/${id}`}
            page={page}
            total={scores.total}
          />
        </Card>
      </PageColumns>
    </>
  );
}
