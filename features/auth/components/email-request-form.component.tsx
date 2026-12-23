"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import type { FormState } from "@/lib/form-state";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type EmailRequestFormProps = {
  requestEmail: (previous: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  successMessage: string;
};

export function EmailRequestForm({
  requestEmail,
  submitLabel,
  successMessage,
}: EmailRequestFormProps) {
  const [state, action] = useActionState(requestEmail, INITIAL_FORM_STATE);

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.status === "success" && (
        <FormMessage tone="success">{successMessage}</FormMessage>
      )}
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <SubmitButton pendingLabel="Sending…">{submitLabel}</SubmitButton>
    </form>
  );
}
