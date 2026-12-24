"use client";

import { CalendarIcon } from "@/components/icons/calendar.icon";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { changeDate } from "@/features/attendance/actions/attendance.action";
import { DateField } from "@/features/attendance/components/date-field.component";
import type { SessionTarget } from "@/features/attendance/services/attendance.service";

type ChangeDateFormProps = {
  target: SessionTarget;
  heldOn: string;
  today: string;
};

export function ChangeDateForm({ target, heldOn, today }: ChangeDateFormProps) {
  return (
    <DialogForm
      title="Change the date"
      variant="option"
      trigger={
        <>
          <CalendarIcon className="size-5 shrink-0" />
          Change date
        </>
      }
      submitLabel="Save date"
      action={changeDate.bind(null, target)}
    >
      {(fieldErrors) => (
        <DateField
          latest={today}
          defaultValue={heldOn}
          errors={fieldErrors?.heldOn}
        />
      )}
    </DialogForm>
  );
}
