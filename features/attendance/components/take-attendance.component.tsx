"use client";

import { CalendarIcon } from "@/components/icons/calendar.icon";
import { CheckIcon } from "@/components/icons/check.icon";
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
        trigger={
          <>
            <CalendarIcon className="size-5 shrink-0" />
            Another date
          </>
        }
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
        <CheckIcon className="size-5 shrink-0" />
        Take attendance
      </ActionButton>
    </>
  );
}
