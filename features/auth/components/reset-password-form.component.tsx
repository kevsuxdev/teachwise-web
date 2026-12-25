"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextLink } from "@/components/ui/text-link.component";
import { resetPassword } from "@/features/auth/actions/auth.action";
import { PASSWORD_HINT } from "@/features/auth/validations/auth.validation";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPassword, INITIAL_FORM_STATE);

  if (state.status === "success") {
    return (
      <FormMessage tone="success">
        Your password is changed and all devices were signed out.{" "}
        <TextLink href="/login">Sign in</TextLink>
      </FormMessage>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.message && (
        <FormMessage tone="error">
          {state.message}{" "}
          <TextLink href="/forgot-password">Send a new link</TextLink>
        </FormMessage>
      )}
      <input type="hidden" name="token" value={token} />
      <PasswordField
        label="New password"
        name="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        errors={state.fieldErrors?.password}
      />
      <PasswordField
        label="Confirm new password"
        name="confirmPassword"
        autoComplete="new-password"
        errors={state.fieldErrors?.confirmPassword}
      />
      <SubmitButton pendingLabel="Saving…">Save new password</SubmitButton>
    </form>
  );
}
