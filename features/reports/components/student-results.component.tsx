import { AlertIcon } from "@/components/icons/alert.icon";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { getStudentGradebook } from "@/features/gradebook/services/gradebook.service";
import { ResultsChart } from "@/features/reports/components/results-chart.component";
import { SignalList } from "@/features/reports/components/signal-list.component";
import { getClassReport } from "@/features/reports/services/report.service";
import { createResultPoints } from "@/features/reports/services/student-result.service";

const MIN_RESULT_COUNT = 2;

type StudentResultsProps = { classId: string; studentId: string };

export async function StudentResults({
  classId,
  studentId,
}: StudentResultsProps) {
  const [{ assessments, scores }, report] = await Promise.all([
    getStudentGradebook(classId, studentId),
    getClassReport(classId),
  ]);
  const points = createResultPoints(assessments, scores, report.assessments);
  const resultCount = points.filter(({ result }) => result !== null).length;
  const studentReport = report.students.find(
    ({ student }) => student.id === studentId,
  );

  return (
    <Card className="print:break-inside-avoid print:border-0">
      <CardHeader title="Results over time" />
      {studentReport && studentReport.signals.length > 0 && (
        <div className="flex gap-2.5 border-b border-border bg-warning-surface px-5 py-3.5 text-sm sm:px-6">
          <AlertIcon className="size-5 shrink-0 text-warning" />
          <div className="min-w-0">
            <h3 className="mb-0.5 font-medium">Worth a check</h3>
            <SignalList report={studentReport} rules={report.rules} />
          </div>
        </div>
      )}
      {resultCount < MIN_RESULT_COUNT ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          Record two or more scores to see how the results change.
        </p>
      ) : (
        <ResultsChart points={points} />
      )}
    </Card>
  );
}
