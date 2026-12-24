"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { checkIn } from "@/features/attendance/actions/check-in.action";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export function CheckInForm({ code }: { code: string }) {
  const [state, action] = useActionState(
    checkIn.bind(null, code),
    INITIAL_FORM_STATE,
  );

  if (state.status === "success") {
    return (
      <>
        <FormMessage tone="success">
          <span className="font-medium break-words">{state.message}</span>
        </FormMessage>
        <p className="mt-4 text-sm text-muted">
          Not you? Tell your teacher. You can close this page now.
        </p>
      </>
    );
  }

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <TextField
        label="Student number"
        name="studentNumber"
        autoCapitalize="none"
        errors={state.fieldErrors?.studentNumber}
      />
      <SubmitButton pendingLabel="Checking in…">Check in</SubmitButton>
    </form>
  );
}
