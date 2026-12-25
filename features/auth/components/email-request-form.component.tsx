"use client";

import { useActionState } from "react";
import { MailIcon } from "@/components/icons/mail.icon";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { TextLink } from "@/components/ui/text-link.component";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { AuthResult } from "@/features/auth/components/auth-result.component";
import type { FormState } from "@/lib/form-state";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type EmailRequestFormProps = {
  requestEmail: (previous: FormState, formData: FormData) => Promise<FormState>;
  title: string;
  description: string;
  submitLabel: string;
  sentText: string;
};

export function EmailRequestForm({
  requestEmail,
  title,
  description,
  submitLabel,
  sentText,
}: EmailRequestFormProps) {
  const [state, action] = useActionState(requestEmail, INITIAL_FORM_STATE);
  const footer = (
    <p>
      <TextLink href="/login">Back to sign in</TextLink>
    </p>
  );

  if (state.status === "success") {
    return (
      <AuthResult
        icon={<MailIcon />}
        title="Check your email"
        description={
          <>
            If{" "}
            <strong className="font-medium text-foreground">
              {state.values?.email}
            </strong>{" "}
            {sentText}
          </>
        }
        footer={footer}
      >
        <p className="text-sm text-muted">
          No email after a few minutes? Check your spam folder, or send it
          again.
        </p>
        <form action={action} className="mt-4">
          <input type="hidden" name="email" value={state.values?.email} />
          <SubmitButton variant="secondary" pendingLabel="Sending…">
            Send it again
          </SubmitButton>
        </form>
      </AuthResult>
    );
  }

  return (
    <AuthPage title={title} description={description} footer={footer}>
      <form action={action} noValidate className="flex flex-col gap-5">
        {state.message && (
          <FormMessage tone="error">{state.message}</FormMessage>
        )}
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
    </AuthPage>
  );
}
