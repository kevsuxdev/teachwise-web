import { DownloadMenu } from "@/components/shared/download-menu.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { StatTile } from "@/features/reports/components/stat-tile.component";
import type { ClassReport } from "@/features/reports/types/report.type";
import { formatCount } from "@/lib/format-count";

type ReportSummaryProps = { classId: string; report: ClassReport };

export function ReportSummary({
  classId,
  report: { rules, summary, students },
}: ReportSummaryProps) {
  const { average, highest, lowest, gradedCount, passingCount } = summary;
  const checkCount = students.filter(
    ({ signals }) => signals.length > 0,
  ).length;

  return (
    <Card className="overflow-hidden">
      <CardHeader title="Class report">
        <div className="flex flex-wrap gap-3 py-1 print:hidden">
          <DownloadMenu
            files={[
              {
                label: "Excel, scores and results",
                path: `/classes/${classId}/export`,
              },
              {
                label: "CSV, student results",
                path: `/classes/${classId}/reports/export`,
              },
            ]}
          />
          <PrintButton />
        </div>
      </CardHeader>
      <dl className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4 print:grid-cols-4">
        <StatTile
          label="Class average"
          note={`${gradedCount} of ${formatCount(students.length, "student")} graded`}
        >
          <GradeValue grade={average} />
        </StatTile>
        <StatTile
          label="Passing"
          note={`With ${rules.passingGrade}% or higher`}
        >
          {passingCount}
          <span className="text-base font-normal text-muted">
            {" "}
            of {gradedCount}
          </span>
        </StatTile>
        <StatTile
          label="Highest grade"
          note={lowest === null ? "No grades yet" : `Lowest is ${lowest}%`}
        >
          <GradeValue grade={highest} />
        </StatTile>
        <StatTile
          label="Students to check"
          note="Based on your rules"
          needsAttention={checkCount > 0}
        >
          {checkCount}
        </StatTile>
      </dl>
    </Card>
  );
}
