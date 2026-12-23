"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextLink } from "@/components/ui/text-link.component";
import { verifyEmail } from "@/features/auth/actions/auth.action";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function VerifyEmailForm({ token }: { token: string }) {
  const [state, action] = useActionState(verifyEmail, INITIAL_FORM_STATE);

  if (state.status === "success") {
    return (
      <FormMessage tone="success">
        Your email is verified. <TextLink href="/login">Sign in</TextLink>
      </FormMessage>
    );
  }

  return (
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
  );
}
