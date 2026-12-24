import { AutoRefresh } from "@/components/shared/auto-refresh.component";
import { QrCode } from "@/components/shared/qr-code.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { closeCheckIn } from "@/features/attendance/actions/check-in.action";
import { OpenCheckInForm } from "@/features/attendance/components/open-check-in-form.component";
import { getAttendancePath } from "@/features/attendance/services/attendance-text.service";
import {
  findOpenCheckIn,
  getSession,
} from "@/features/attendance/services/attendance.service";
import { formatTime } from "@/lib/format-date";
import { requireRecordId } from "@/lib/record-id";
import { getRequestOrigin } from "@/lib/request-origin";
import { getTimeZone } from "@/lib/today";

const REFRESH_SECONDS = 5;

type CheckInScreenProps = Pick<
  PageProps<"/classes/[classId]/attendance/[sessionId]/check-in">,
  "params"
>;

export async function CheckInScreen({ params }: CheckInScreenProps) {
  const { classId, sessionId } = await params;
  const target = {
    classId: requireRecordId(classId),
    sessionId: requireRecordId(sessionId),
  };
  const [session, checkIn, origin, timeZone] = await Promise.all([
    getSession(target),
    findOpenCheckIn(target),
    getRequestOrigin(),
    getTimeZone(),
  ]);

  return (
    <Card className="grid items-center gap-6 p-5 text-center sm:p-6 lg:grid-cols-2 lg:gap-10 lg:text-left">
      {checkIn && (
        <QrCode
          text={`${origin}/check-in/${checkIn.code}`}
          label="QR code that opens the check-in page"
          className="mx-auto aspect-square w-[min(100%,65vh)]"
        />
      )}
      <div className="flex flex-col items-center gap-5 lg:items-start">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            {checkIn ? "Scan to check in" : "Check-in is closed"}
          </h2>
          {checkIn && (
            <p className="mt-1.5 text-pretty text-muted">
              Open your phone’s camera, scan the code and enter your student
              number.
            </p>
          )}
        </div>
        <p role="status" className="text-3xl font-semibold tabular-nums">
          {session.presentCount + session.lateCount} of {session.studentCount}{" "}
          here
        </p>
        {checkIn && (
          <>
            <p className="text-sm text-pretty text-muted">
              Open until {formatTime(checkIn.endsAt, timeZone)}. The code
              changes every 30 seconds.
            </p>
            <AutoRefresh seconds={REFRESH_SECONDS} />
          </>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          {checkIn ? (
            <ActionButton
              variant="secondary"
              pendingLabel="Closing…"
              action={closeCheckIn.bind(null, target)}
            >
              Close check-in
            </ActionButton>
          ) : (
            <OpenCheckInForm target={target}>Open it again</OpenCheckInForm>
          )}
          <ButtonLink
            href={getAttendancePath(classId, sessionId)}
            variant={checkIn ? "secondary" : "primary"}
          >
            Back to the list
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}
