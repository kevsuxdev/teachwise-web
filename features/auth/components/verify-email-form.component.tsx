"use client";

import { useActionState } from "react";
import { CheckIcon } from "@/components/icons/check.icon";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextLink } from "@/components/ui/text-link.component";
import { verifyEmail } from "@/features/auth/actions/auth.action";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { AuthResult } from "@/features/auth/components/auth-result.component";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function VerifyEmailForm({ token }: { token: string }) {
  const [state, action] = useActionState(verifyEmail, INITIAL_FORM_STATE);

  if (state.status === "success") {
    return (
      <AuthResult
        icon={<CheckIcon />}
        title="Your email is verified"
        description="Your account is ready to use."
      >
        <ButtonLink href="/login" className="w-full">
          Sign in
        </ButtonLink>
      </AuthResult>
    );
  }

  return (
    <AuthPage
      title="Verify your email"
      description="Confirm that this email address is yours to finish signing up."
      footer={
        <p>
          Already verified? <TextLink href="/login">Sign in</TextLink>
        </p>
      }
    >
      <form action={action} className="flex flex-col gap-5">
        {state.message && (
          <FormMessage tone="error">
            {state.message}{" "}
            <TextLink href="/verify-email">Send a new link</TextLink>
          </FormMessage>
        )}
        <input type="hidden" name="token" value={token} />
        <SubmitButton pendingLabel="Verifying…">Verify email</SubmitButton>
      </form>
    </AuthPage>
  );
}
