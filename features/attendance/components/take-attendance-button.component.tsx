import { CheckIcon } from "@/components/icons/check.icon";
import { ActionButton } from "@/components/ui/action-button.component";
import { takeAttendance } from "@/features/attendance/actions/attendance.action";

export function TakeAttendanceButton({ classId }: { classId: string }) {
  return (
    <ActionButton
      pendingLabel="Opening…"
      action={takeAttendance.bind(null, classId)}
    >
      <CheckIcon className="size-5 shrink-0" />
      Take attendance
    </ActionButton>
  );
}
