import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { ResultBar } from "@/features/reports/components/result-bar.component";
import type { AssessmentReport } from "@/features/reports/types/report.type";
import { formatDate } from "@/lib/format-date";

export const RESULT_COLUMNS =
  "@3xl:grid-cols-[minmax(0,1fr)_minmax(0,18rem)_4.5rem_4.5rem_4.5rem]";

type AssessmentResultProps = {
  assessment: AssessmentReport;
  category?: string;
  passingGrade: number;
};

export function AssessmentResult({
  assessment: {
    id,
    title,
    heldOn,
    average,
    highest,
    lowest,
    scoredCount,
    missingCount,
  },
  category,
  passingGrade,
}: AssessmentResultProps) {
  return (
    <ListRow className={`gap-y-2 ${RESULT_COLUMNS} print:break-inside-avoid`}>
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words @3xl:text-sm">
          <RowLink href={`/assessments/${id}`}>{title}</RowLink>
        </h3>
        <p className="break-words text-muted">
          {[formatDate(heldOn), category].filter(Boolean).join(", ")}
        </p>
      </div>
      {scoredCount === 0 ? (
        <p className="text-muted">No scores yet</p>
      ) : (
        <div className="flex items-center gap-3">
          <ResultBar result={average} passingGrade={passingGrade} />
          <p className="w-16 shrink-0 text-right font-medium tabular-nums">
            <span className="sr-only">Average </span>
            <GradeValue grade={average} />
          </p>
        </div>
      )}
      <p className="text-muted @3xl:hidden">
        {[
          highest !== null && `Highest ${highest}%`,
          lowest !== null && `lowest ${lowest}%`,
          missingCount > 0 && `${missingCount} missing`,
        ]
          .filter(Boolean)
          .join(", ")}
      </p>
      <p className="hidden text-right tabular-nums @3xl:block">
        <span className="sr-only">Highest </span>
        <GradeValue grade={highest} />
      </p>
      <p className="hidden text-right tabular-nums @3xl:block">
        <span className="sr-only">Lowest </span>
        <GradeValue grade={lowest} />
      </p>
      <p className="hidden text-right tabular-nums @3xl:block">
        <span className="sr-only">Missing </span>
        {missingCount}
      </p>
    </ListRow>
  );
}
