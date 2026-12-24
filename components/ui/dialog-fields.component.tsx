"use client";

import { useActionState, type ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export type DialogFieldsProps = {
  action: (formData: FormData) => Promise<FormState>;
  submitLabel: string;
  pendingLabel?: string;
  submitVariant?: ButtonVariant;
  children: (fieldErrors: FormState["fieldErrors"]) => ReactNode;
  onClose: () => void;
};

export function DialogFields({
  action,
  submitLabel,
  pendingLabel = "Saving…",
  submitVariant,
  children,
  onClose,
}: DialogFieldsProps) {
  const [state, formAction] = useActionState(
    async (_previous: FormState, formData: FormData) => {
      const next = await action(formData);

      if (next.status === "success") {
        onClose();
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={formAction}
      onSubmit={submitWithoutReset(formAction)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      {children(state.fieldErrors)}
      <DialogActions onCancel={onClose}>
        <SubmitButton variant={submitVariant} pendingLabel={pendingLabel}>
          {submitLabel}
        </SubmitButton>
      </DialogActions>
    </form>
  );
}
