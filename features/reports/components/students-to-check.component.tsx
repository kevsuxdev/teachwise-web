import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListRow } from "@/components/shared/list-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RowLink } from "@/components/ui/row-link.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { ReportRulesForm } from "@/features/reports/components/report-rules-form.component";
import { SignalList } from "@/features/reports/components/signal-list.component";
import { describeRules } from "@/features/reports/services/report-text.service";
import type {
  ReportRules,
  StudentReport,
} from "@/features/reports/types/report.type";
import { getListedName } from "@/features/students/services/student-name.service";

const COLUMNS =
  "@3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,7rem)] grid-cols-[minmax(0,1fr)_auto]";

type StudentsToCheckProps = {
  classId: string;
  students: StudentReport[];
  rules: ReportRules;
};

export function StudentsToCheck({
  classId,
  students,
  rules,
}: StudentsToCheckProps) {
  const listed = students.filter(({ signals }) => signals.length > 0);

  return (
    <ListCard
      header={
        <>
          <CardHeader title="Students to check">
            <div className="py-1 print:hidden">
              <ReportRulesForm classId={classId} rules={rules} />
            </div>
          </CardHeader>
          <p className="border-b border-border px-5 py-3 text-sm text-pretty text-muted sm:px-6">
            <span className="block max-w-prose">
              Students with {describeRules(rules)}. This is a prompt for your
              own review, not a decision about a student.
            </span>
          </p>
        </>
      }
    >
      {listed.length === 0 ? (
        <p className="px-5 py-6 text-sm sm:px-6">
          No student matches your rules right now.
        </p>
      ) : (
        <>
          <ListColumns className={COLUMNS}>
            <span>Student</span>
            <span>Reason</span>
            <span className="text-right">Grade</span>
          </ListColumns>
          <ul className="divide-y divide-border">
            {listed.map((report) => (
              <ListRow key={report.student.id} className={COLUMNS}>
                <h3 className="min-w-0 text-base font-medium break-words @3xl:text-sm">
                  <RowLink
                    href={`/classes/${classId}/students/${report.student.id}`}
                  >
                    {getListedName(report.student)}
                  </RowLink>
                </h3>
                <div className="col-span-2 row-start-2 min-w-0 text-muted @3xl:col-span-1 @3xl:row-start-auto">
                  <SignalList report={report} rules={rules} />
                </div>
                <p
                  className={`text-right font-medium tabular-nums ${report.grade !== null && report.grade < rules.passingGrade ? "text-danger" : ""}`}
                >
                  <GradeValue
                    grade={report.grade}
                    isComplete={report.isComplete}
                  />
                </p>
              </ListRow>
            ))}
          </ul>
        </>
      )}
    </ListCard>
  );
}
