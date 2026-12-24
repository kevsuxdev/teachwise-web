"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { SelectField } from "@/components/ui/select-field.component";
import { openCheckIn } from "@/features/attendance/actions/check-in.action";
import type { SessionTarget } from "@/features/attendance/services/attendance.service";
import { CHECK_IN_MINUTES } from "@/features/attendance/types/attendance.type";

const DEFAULT_MINUTES = 10;

type OpenCheckInFormProps = {
  target: SessionTarget;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function OpenCheckInForm({
  target,
  variant,
  children,
}: OpenCheckInFormProps) {
  return (
    <DialogForm
      title="QR check-in"
      trigger={children}
      variant={variant}
      submitLabel="Show the QR code"
      pendingLabel="Opening…"
      action={openCheckIn.bind(null, target)}
    >
      {(fieldErrors) => (
        <>
          <div className="flex flex-col gap-3 text-sm text-pretty text-muted">
            <p>
              Show the code on a screen. Students scan it with their phone,
              enter their student number and are marked present.
            </p>
            <p>
              A student could type a friend’s number, so compare the count with
              the people in the room. Mark students without a number yourself.
            </p>
          </div>
          <SelectField
            label="Keep it open for"
            name="minutes"
            defaultValue={DEFAULT_MINUTES}
            errors={fieldErrors?.minutes}
          >
            {CHECK_IN_MINUTES.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes} minutes
              </option>
            ))}
          </SelectField>
        </>
      )}
    </DialogForm>
  );
}
