"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { TextLink } from "@/components/ui/text-link.component";
import { PhoneFields } from "@/features/auth/components/phone-fields.component";
import { register } from "@/features/auth/actions/auth.action";
import { PASSWORD_HINT } from "@/features/auth/validations/auth.validation";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function RegisterForm() {
  const [state, action] = useActionState(register, INITIAL_FORM_STATE);

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-5">
        <FormMessage tone="success">
          <p className="font-medium">Check your email to finish signing up.</p>
          <p className="mt-1 break-words">
            Open the link we sent to {state.values?.email}. It expires in 24
            hours.
          </p>
        </FormMessage>
        <p className="text-sm text-muted">
          No email after a few minutes? Check your spam folder or{" "}
          <TextLink href="/verify-email">request a new link</TextLink>.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="First name"
          name="firstName"
          autoComplete="given-name"
          defaultValue={state.values?.firstName}
          errors={state.fieldErrors?.firstName}
        />
        <TextField
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          defaultValue={state.values?.lastName}
          errors={state.fieldErrors?.lastName}
        />
      </div>
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <PhoneFields
        phonePrefix={state.values?.phonePrefix}
        phoneNumber={state.values?.phoneNumber}
        errors={state.fieldErrors}
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        errors={state.fieldErrors?.password}
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        autoComplete="new-password"
        errors={state.fieldErrors?.confirmPassword}
      />
      <SubmitButton pendingLabel="Creating account…">
        Create account
      </SubmitButton>
    </form>
  );
}
