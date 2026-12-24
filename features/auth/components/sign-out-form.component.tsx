"use client";

import { useActionState } from "react";
import { SignOutIcon } from "@/components/icons/sign-out.icon";
import type { ButtonVariant } from "@/components/ui/button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type SignOutFormProps = {
  label: string;
  signOut: () => Promise<FormState>;
  variant?: ButtonVariant;
};

export function SignOutForm({
  label,
  signOut,
  variant = "secondary",
}: SignOutFormProps) {
  const [state, action] = useActionState(async () => {
    const result = await signOut();

    if (result.status === "success") {
      window.location.replace("/login");
    }

    return result;
  }, INITIAL_FORM_STATE);

  return (
    <form action={action} className="flex flex-col items-start gap-3">
      {state.message && (
        <div className="collapsed:fixed collapsed:bottom-4 collapsed:left-22 collapsed:w-72">
          <FormMessage tone="error">{state.message}</FormMessage>
        </div>
      )}
      <SubmitButton variant={variant} pendingLabel="Signing out…">
        <SignOutIcon className="size-5 shrink-0" />
        {label}
      </SubmitButton>
    </form>
  );
}
