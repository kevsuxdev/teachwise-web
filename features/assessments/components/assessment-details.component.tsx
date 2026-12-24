import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageColumns } from "@/components/shared/page-columns.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Pagination } from "@/components/shared/pagination.component";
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
import { getClassLabel } from "@/features/classes/services/class-label.service";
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
        title={title}
        description={
          <>
            <Link
              href={classPath}
              className="rounded-sm font-medium text-link underline decoration-link/35 underline-offset-4 hover:decoration-current"
            >
              {getClassLabel(assessedClass)}
            </Link>
            {category && `, ${category.name}`}, {formatDate(heldOn)}, out of{" "}
            {maxScore}
          </>
        }
        action={
          <div className="flex flex-wrap gap-3">
            <AssessmentEditor assessment={assessment} categories={categories} />
            {assessment.recordedCount === 0 && (
              <ConfirmButton
                title={`Delete ${title}?`}
                description="This assessment has no scores yet. Deleting it can’t be undone."
                confirmLabel="Delete assessment"
                pendingLabel="Deleting…"
                action={removeAssessment.bind(null, id, assessedClass.id)}
              >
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
            <p className="text-sm text-muted">
              <AssessmentProgress {...assessment} />
            </p>
          </CardHeader>
          {scores.items.length === 0 ? (
            <div className="flex flex-col items-start gap-4 px-5 py-6 sm:px-6">
              <p className="text-muted">
                Add the students of this class, then enter their scores here.
              </p>
              <ButtonLink href={`${classPath}/students`} variant="secondary">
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
