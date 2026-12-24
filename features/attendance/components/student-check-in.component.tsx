import { CheckInForm } from "@/features/attendance/components/check-in-form.component";
import { formatHeldOn } from "@/features/attendance/services/attendance-text.service";
import { findCheckIn } from "@/features/attendance/services/check-in.service";
import { getClassLabel } from "@/features/classes/services/class-label.service";

type StudentCheckInProps = Pick<PageProps<"/check-in/[code]">, "params">;

export async function StudentCheckIn({ params }: StudentCheckInProps) {
  const { code } = await params;
  const checkIn = await findCheckIn(code);

  if (!checkIn) {
    return (
      <>
        <h1 className="text-2xl font-semibold tracking-tight text-balance">
          This code no longer works
        </h1>
        <p className="mt-2 text-pretty text-muted">
          The code changes every 30 seconds. Scan the one on the screen again,
          or ask your teacher if check-in is still open.
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight text-balance break-words">
        {getClassLabel(checkIn.class)}
      </h1>
      <p className="mt-1.5 mb-8 text-muted">
        Attendance for {formatHeldOn(checkIn.heldOn)}
      </p>
      <CheckInForm code={code} />
    </>
  );
}
