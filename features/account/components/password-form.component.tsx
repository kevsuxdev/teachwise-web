"use client";

import { useActionState } from "react";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { changePassword } from "@/features/account/actions/account.action";
import { PASSWORD_HINT } from "@/features/auth/validations/auth.validation";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, INITIAL_FORM_STATE);

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.message && (
        <FormMessage tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </FormMessage>
      )}
      <FieldGroup>
        <PasswordField
          label="Current password"
          name="currentPassword"
          autoComplete="current-password"
          errors={state.fieldErrors?.currentPassword}
        />
        <PasswordField
          label="New password"
          name="newPassword"
          autoComplete="new-password"
          hint={PASSWORD_HINT}
          errors={state.fieldErrors?.newPassword}
        />
      </FieldGroup>
      <FormActions>
        <SubmitButton pendingLabel="Changing…">Change password</SubmitButton>
      </FormActions>
    </form>
  );
}
