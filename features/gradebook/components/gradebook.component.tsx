import { redirect } from "next/navigation";
import { AlertIcon } from "@/components/icons/alert.icon";
import { SlidersIcon } from "@/components/icons/sliders.icon";
import { DownloadMenu } from "@/components/shared/download-menu.component";
import { Pagination } from "@/components/shared/pagination.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { GradebookEmpty } from "@/features/gradebook/components/gradebook-empty.component";
import { GradebookTable } from "@/features/gradebook/components/gradebook-table.component";
import { getUncategorized } from "@/features/gradebook/services/assessment-group.service";
import {
  AVERAGING_LABELS,
  describeWeights,
  MISSING_SCORE_LABELS,
} from "@/features/gradebook/services/grade-text.service";
import { getGradebook } from "@/features/gradebook/services/gradebook.service";
import { formatCount } from "@/lib/format-count";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";

type GradebookProps = PageProps<"/classes/[classId]/gradebook">;

export async function Gradebook({ params, searchParams }: GradebookProps) {
  const classId = requireRecordId((await params).classId);
  const page = parsePageNumber((await searchParams).page);
  const path = `/classes/${classId}/gradebook`;
  const gradebook = await getGradebook(classId, page);
  const { setup, assessments, items, total } = gradebook;

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  const isEmpty = total === 0 || assessments.length === 0;
  const hasCategories = setup.categories.length > 0;
  const uncountedCount = hasCategories
    ? getUncategorized(assessments).length
    : 0;

  return (
    <Card
      data-print="landscape"
      className="overflow-hidden print:overflow-visible print:border-0"
    >
      <CardHeader title="Grades">
        <div className="flex flex-wrap gap-3 py-1 print:hidden">
          <ButtonLink href={`${path}/setup`} variant="secondary">
            <SlidersIcon className="size-5 shrink-0" />
            Grading setup
          </ButtonLink>
          {!isEmpty && (
            <>
              <DownloadMenu
                files={[
                  {
                    label: "Excel, scores and results",
                    path: `/classes/${classId}/export`,
                  },
                  { label: "CSV, scores", path: `${path}/export` },
                ]}
              />
              <PrintButton />
            </>
          )}
        </div>
      </CardHeader>
      <p className="border-b border-border px-5 py-3 text-sm text-muted sm:px-6">
        {hasCategories
          ? describeWeights(setup.categories)
          : AVERAGING_LABELS[setup.averagingMethod]}
        . {MISSING_SCORE_LABELS[setup.missingScoreRule]}.{" "}
        <TextLink href={`${path}/history`} className="print:hidden">
          Grade history
        </TextLink>
      </p>
      {uncountedCount > 0 && (
        <div className="flex gap-2.5 border-b border-border bg-warning-surface px-5 py-3 text-sm sm:px-6">
          <AlertIcon className="size-5 shrink-0 text-warning" />
          <p>
            {formatCount(uncountedCount, "assessment has", "assessments have")}{" "}
            no category, so {uncountedCount === 1 ? "it doesn’t" : "they don’t"}{" "}
            count in these grades. Open the assessment and choose Edit to add
            one.
          </p>
        </div>
      )}
      {isEmpty ? (
        <GradebookEmpty classId={classId} hasStudents={total > 0} />
      ) : (
        <GradebookTable classId={classId} gradebook={gradebook} />
      )}
      <Pagination path={path} page={page} total={total} />
    </Card>
  );
}
