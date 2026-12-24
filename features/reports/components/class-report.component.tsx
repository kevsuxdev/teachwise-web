import { ChartIcon } from "@/components/icons/chart.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { AssessmentResults } from "@/features/reports/components/assessment-results.component";
import { CategoryResults } from "@/features/reports/components/category-results.component";
import { GradeDistribution } from "@/features/reports/components/grade-distribution.component";
import { ReportSummary } from "@/features/reports/components/report-summary.component";
import { StudentsToCheck } from "@/features/reports/components/students-to-check.component";
import { getClassReport } from "@/features/reports/services/report.service";
import { requireRecordId } from "@/lib/record-id";

type ClassReportProps = Pick<PageProps<"/classes/[classId]/reports">, "params">;

export async function ClassReport({ params }: ClassReportProps) {
  const classId = requireRecordId((await params).classId);
  const report = await getClassReport(classId);
  const { rules, summary, distribution, categories, assessments, students } =
    report;
  const hasScores = assessments.some(
    ({ scoredCount, missingCount }) => scoredCount + missingCount > 0,
  );

  if (students.length === 0 || !hasScores) {
    return (
      <Card>
        <EmptyMessage
          icon={<ChartIcon />}
          title={students.length === 0 ? "No students yet" : "No scores yet"}
          text={
            students.length === 0
              ? "Add the students of this class, then record their scores to see how the class is doing."
              : "Record the scores of an assessment to see how the class is doing."
          }
        >
          <ButtonLink
            href={`/classes/${classId}/${students.length === 0 ? "students" : "gradebook"}`}
            variant="secondary"
          >
            {students.length === 0 ? "Add students" : "Open the gradebook"}
          </ButtonLink>
        </EmptyMessage>
      </Card>
    );
  }

  return (
    <div data-print="landscape" className="flex flex-col gap-6">
      <ReportSummary classId={classId} report={report} />
      <div
        className={`grid gap-6 ${categories.length > 0 ? "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] print:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : ""}`}
      >
        <GradeDistribution
          distribution={distribution}
          gradedCount={summary.gradedCount}
          passingGrade={rules.passingGrade}
        />
        {categories.length > 0 && (
          <CategoryResults
            categories={categories}
            passingGrade={rules.passingGrade}
          />
        )}
      </div>
      <StudentsToCheck classId={classId} students={students} rules={rules} />
      <AssessmentResults
        classId={classId}
        assessments={assessments}
        categories={categories}
        passingGrade={rules.passingGrade}
      />
    </div>
  );
}
