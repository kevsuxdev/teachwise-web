import { PeopleIcon } from "@/components/icons/people.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import { AttendanceRate } from "@/features/attendance/components/attendance-rate.component";
import { TakeAttendanceButton } from "@/features/attendance/components/take-attendance-button.component";
import { getAttendanceSummary } from "@/features/attendance/services/attendance.service";
import { getClass } from "@/features/classes/services/class.service";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { StatTile } from "@/features/reports/components/stat-tile.component";
import { getClassReport } from "@/features/reports/services/report.service";
import { formatCount } from "@/lib/format-count";
import { getToday } from "@/lib/today";

export async function ClassGlance({ classId }: { classId: string }) {
  const path = `/classes/${classId}`;
  const { studentCount, archivedAt } = await getClass(classId);

  if (studentCount === 0) {
    return (
      <Card>
        <EmptyMessage
          icon={<PeopleIcon />}
          title="Start with your class list"
          text="Add your students, then you can record their scores and take attendance."
        >
          <ButtonLink href={`${path}/students`}>
            <PlusIcon className="size-5 shrink-0" />
            Add students
          </ButtonLink>
        </EmptyMessage>
      </Card>
    );
  }

  const [report, attendance, unscored] = await Promise.all([
    getClassReport(classId),
    getAttendanceSummary(classId),
    getAssessments({
      classId,
      needsScores: true,
      heldBefore: await getToday(),
      pageSize: 1,
    }),
  ]);
  const { average, gradedCount, passingCount } = report.summary;
  const checkCount = report.students.filter(
    ({ signals }) => signals.length > 0,
  ).length;

  return (
    <Card className="overflow-hidden">
      <CardHeader title={formatCount(studentCount, "student")}>
        {!archivedAt && <TakeAttendanceButton classId={classId} />}
      </CardHeader>
      <dl className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
        <StatTile
          label="Class average"
          note={
            gradedCount === 0
              ? "No grades yet"
              : `${passingCount} of ${gradedCount} passing`
          }
          href={`${path}/gradebook`}
        >
          <GradeValue grade={average} />
        </StatTile>
        <StatTile
          label="Attendance"
          note={`${formatCount(attendance.dayCount, "day")} recorded`}
          href={`${path}/attendance`}
        >
          <AttendanceRate rate={attendance.rate} />
        </StatTile>
        <StatTile
          label="Students to check"
          note={
            checkCount === 0 ? "Nobody right now" : "Low, falling or missing"
          }
          href={`${path}/reports`}
          needsAttention={checkCount > 0}
        >
          {checkCount}
        </StatTile>
        <StatTile
          label="Needs scores"
          note={
            unscored.total === 0
              ? "All past assessments scored"
              : unscored.items[0].title
          }
          href={
            unscored.total === 0
              ? undefined
              : `/assessments/${unscored.items[0].id}`
          }
          needsAttention={unscored.total > 0}
        >
          {unscored.total}
        </StatTile>
      </dl>
    </Card>
  );
}
