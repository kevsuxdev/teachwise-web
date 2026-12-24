import { redirect } from "next/navigation";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { DownloadIcon } from "@/components/icons/download.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { Card } from "@/components/ui/card.component";
import { AttendanceSummaryCard } from "@/features/attendance/components/attendance-summary-card.component";
import { SessionList } from "@/features/attendance/components/session-list.component";
import { StudentTotals } from "@/features/attendance/components/student-totals.component";
import { TakeAttendance } from "@/features/attendance/components/take-attendance.component";
import { getAttendancePath } from "@/features/attendance/services/attendance-text.service";
import {
  getAttendanceSummary,
  getSessions,
} from "@/features/attendance/services/attendance.service";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

const DATES_PER_PAGE = 15;

type ClassAttendanceProps = PageProps<"/classes/[classId]/attendance">;

export async function ClassAttendance({
  params,
  searchParams,
}: ClassAttendanceProps) {
  const classId = requireRecordId((await params).classId);
  const page = parsePageNumber((await searchParams).page);
  const [summary, sessions, today] = await Promise.all([
    getAttendanceSummary(classId),
    getSessions(classId, page, DATES_PER_PAGE),
    getToday(),
  ]);

  if (sessions.items.length === 0 && page > 1) {
    redirect(getAttendancePath(classId));
  }

  if (summary.students.length === 0) {
    return (
      <Card>
        <EmptyMessage
          icon={<CalendarIcon />}
          title="No students yet"
          text="Add the students of this class, then take their attendance here."
        >
          <ButtonLink href={`/classes/${classId}/students`} variant="secondary">
            <PlusIcon className="size-5 shrink-0" />
            Add students
          </ButtonLink>
        </EmptyMessage>
      </Card>
    );
  }

  if (sessions.total === 0) {
    return (
      <Card>
        <EmptyMessage
          icon={<CalendarIcon />}
          title="No attendance yet"
          text="Mark the class yourself, or let students check in by scanning a QR code."
        >
          <div className="flex flex-wrap justify-center gap-3">
            <TakeAttendance classId={classId} today={today} />
          </div>
        </EmptyMessage>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AttendanceSummaryCard summary={summary}>
        <a
          href={`${getAttendancePath(classId)}/export`}
          className={getButtonClassName("secondary")}
        >
          <DownloadIcon className="size-5 shrink-0" />
          Download CSV
        </a>
        <TakeAttendance classId={classId} today={today} />
      </AttendanceSummaryCard>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <SessionList
          classId={classId}
          sessions={sessions}
          page={page}
          pageSize={DATES_PER_PAGE}
        />
        <StudentTotals classId={classId} students={summary.students} />
      </div>
    </div>
  );
}
