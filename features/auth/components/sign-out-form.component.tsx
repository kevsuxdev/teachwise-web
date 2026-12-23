"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type SignOutFormProps = {
  label: string;
  signOut: () => Promise<FormState>;
};

export function SignOutForm({ label, signOut }: SignOutFormProps) {
  const [state, action] = useActionState(async () => {
    const result = await signOut();

    // Next.js keeps visited pages in the tab, so only a full page load removes
    // this person's details before someone else signs in.
    if (result.status === "success") {
      window.location.replace("/login");
    }

    return result;
  }, INITIAL_FORM_STATE);

  return (
    <form action={action} className="flex flex-col items-start gap-5">
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <SubmitButton variant="secondary" pendingLabel="Signing out…">
        {label}
      </SubmitButton>
    </form>
  );
}
