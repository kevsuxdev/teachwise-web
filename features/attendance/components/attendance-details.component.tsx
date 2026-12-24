import { redirect } from "next/navigation";
import { AccountIcon } from "@/components/icons/account.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { QrCodeIcon } from "@/components/icons/qr-code.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { BackLink } from "@/components/shared/back-link.component";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { OptionsMenu } from "@/components/shared/options-menu.component";
import { Pagination } from "@/components/shared/pagination.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeAttendance } from "@/features/attendance/actions/attendance.action";
import { AttendanceForm } from "@/features/attendance/components/attendance-form.component";
import { ChangeDateForm } from "@/features/attendance/components/change-date-form.component";
import { OpenCheckInForm } from "@/features/attendance/components/open-check-in-form.component";
import {
  countUnmarked,
  formatHeldOn,
  getAttendancePath,
} from "@/features/attendance/services/attendance-text.service";
import {
  findOpenCheckIn,
  getRecords,
  getSession,
} from "@/features/attendance/services/attendance.service";
import { formatTime } from "@/lib/format-date";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getTimeZone, getToday } from "@/lib/today";

type AttendanceDetailsProps =
  PageProps<"/classes/[classId]/attendance/[sessionId]">;

export async function AttendanceDetails({
  params,
  searchParams,
}: AttendanceDetailsProps) {
  const { classId, sessionId } = await params;
  const target = {
    classId: requireRecordId(classId),
    sessionId: requireRecordId(sessionId),
  };
  const page = parsePageNumber((await searchParams).page);
  const path = getAttendancePath(classId, sessionId);
  const [session, records, checkIn, timeZone, today] = await Promise.all([
    getSession(target),
    getRecords(target, page),
    findOpenCheckIn(target),
    getTimeZone(),
    getToday(),
  ]);

  if (records.items.length === 0 && page > 1) {
    redirect(path);
  }

  const { heldOn, studentCount } = session;
  const date = formatHeldOn(heldOn);

  return (
    <div>
      <BackLink href={getAttendancePath(classId)}>All dates</BackLink>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">{date}</h2>
        <div className="flex flex-wrap gap-3">
          {studentCount > 0 &&
            (checkIn ? (
              <ButtonLink href={`${path}/check-in`} variant="secondary">
                <QrCodeIcon className="size-5 shrink-0" />
                Show the QR code
              </ButtonLink>
            ) : (
              <OpenCheckInForm target={target}>
                <QrCodeIcon className="size-5 shrink-0" />
                QR check-in
              </OpenCheckInForm>
            ))}
          <OptionsMenu>
            <ChangeDateForm target={target} heldOn={heldOn} today={today} />
            <ConfirmButton
              variant="option-danger"
              title={`Delete attendance for ${date}?`}
              description="Every mark and note for this date will be deleted for good. This can’t be undone."
              confirmLabel="Delete attendance"
              pendingLabel="Deleting…"
              action={removeAttendance.bind(null, target)}
            >
              <TrashIcon className="size-5 shrink-0" />
              Delete
            </ConfirmButton>
          </OptionsMenu>
        </div>
      </div>
      <Card>
        <CardHeader title="Students">
          <p className="text-sm text-muted tabular-nums">
            {studentCount - countUnmarked(session)} of {studentCount} marked
          </p>
        </CardHeader>
        {studentCount === 0 ? (
          <EmptyMessage
            icon={<AccountIcon />}
            title="No students yet"
            text="Add the students of this class, then mark them here."
          >
            <ButtonLink
              href={`/classes/${classId}/students`}
              variant="secondary"
            >
              <PlusIcon className="size-5 shrink-0" />
              Add students
            </ButtonLink>
          </EmptyMessage>
        ) : (
          <AttendanceForm
            key={page}
            target={target}
            records={records.items.map((record) => ({
              ...record,
              checkedInTime: record.checkedInAt
                ? formatTime(record.checkedInAt, timeZone)
                : undefined,
            }))}
          />
        )}
        <Pagination path={path} page={page} total={records.total} />
      </Card>
    </div>
  );
}
