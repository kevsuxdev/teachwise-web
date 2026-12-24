"use client";

import { ActionButton } from "@/components/ui/action-button.component";
import { DialogForm } from "@/components/ui/dialog-form.component";
import {
  takeAttendance,
  takeAttendanceOn,
} from "@/features/attendance/actions/attendance.action";
import { DateField } from "@/features/attendance/components/date-field.component";

type TakeAttendanceProps = { classId: string; today: string };

export function TakeAttendance({ classId, today }: TakeAttendanceProps) {
  return (
    <>
      <DialogForm
        title="Attendance for another date"
        trigger="Another date"
        submitLabel="Take attendance"
        pendingLabel="Opening…"
        action={takeAttendanceOn.bind(null, classId)}
      >
        {(fieldErrors) => (
          <DateField latest={today} errors={fieldErrors?.heldOn} />
        )}
      </DialogForm>
      <ActionButton
        pendingLabel="Opening…"
        action={takeAttendance.bind(null, classId)}
      >
        Take attendance
      </ActionButton>
    </>
  );
}
