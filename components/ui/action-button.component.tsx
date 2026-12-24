"use client";

import { useActionState } from "react";
import type { ComponentProps } from "react";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type ActionButtonProps = Omit<
  ComponentProps<typeof SubmitButton>,
  "formAction"
> & { action: () => Promise<FormState> };

export function ActionButton({ action, ...props }: ActionButtonProps) {
  const [state, formAction] = useActionState(action, INITIAL_FORM_STATE);

  return (
    <form action={formAction}>
      <SubmitButton {...props} />
      {state.message && state.status === "error" && (
        <p role="alert" className="mt-2 max-w-64 text-sm text-danger">
          {state.message}
        </p>
      )}
    </form>
  );
}
