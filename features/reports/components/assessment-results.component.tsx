import { DownloadIcon } from "@/components/icons/download.icon";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { CardHeader } from "@/components/ui/card-header.component";
import {
  AssessmentResult,
  RESULT_COLUMNS,
} from "@/features/reports/components/assessment-result.component";
import type {
  AssessmentReport,
  CategoryReport,
} from "@/features/reports/types/report.type";

type AssessmentResultsProps = {
  classId: string;
  assessments: AssessmentReport[];
  categories: CategoryReport[];
  passingGrade: number;
};

export function AssessmentResults({
  classId,
  assessments,
  categories,
  passingGrade,
}: AssessmentResultsProps) {
  return (
    <ListCard
      header={
        <>
          <CardHeader title="Assessments">
            <a
              href={`/classes/${classId}/reports/export?of=assessments`}
              aria-label="Download CSV of assessment results"
              className={`${getButtonClassName("secondary")} my-1 print:hidden`}
            >
              <DownloadIcon className="size-5 shrink-0" />
              Download CSV
            </a>
          </CardHeader>
          <p className="border-b border-border px-5 py-3 text-sm text-pretty text-muted sm:px-6">
            Averages of the recorded scores, without missing ones. The dashed
            line marks {passingGrade}%.
          </p>
        </>
      }
    >
      <ListColumns className={RESULT_COLUMNS}>
        <span>Assessment</span>
        <span>Average</span>
        <span className="text-right">Highest</span>
        <span className="text-right">Lowest</span>
        <span className="text-right">Missing</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {assessments.map((assessment) => (
          <AssessmentResult
            key={assessment.id}
            assessment={assessment}
            category={
              categories.find(({ id }) => id === assessment.categoryId)?.name
            }
            passingGrade={passingGrade}
          />
        ))}
      </ul>
    </ListCard>
  );
}
