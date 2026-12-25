"use client";

import { useActionState, type ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

export type ConfirmFormProps = {
  description: ReactNode;
  descriptionId: string;
  details?: ReactNode;
  cancelLabel?: string;
  confirmLabel: string;
  pendingLabel: string;
  confirmVariant?: ButtonVariant;
  action: () => Promise<FormState>;
  onClose: () => void;
};

export function ConfirmForm({
  description,
  descriptionId,
  details,
  cancelLabel,
  confirmLabel,
  pendingLabel,
  confirmVariant = "danger",
  action,
  onClose,
}: ConfirmFormProps) {
  const [state, formAction] = useActionState(async () => {
    const next = await action();

    if (next.status === "success") {
      onClose();
    }

    return next;
  }, INITIAL_FORM_STATE);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <p
        id={descriptionId}
        className="text-pretty whitespace-normal text-muted"
      >
        {description}
      </p>
      {details}
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <DialogActions cancelLabel={cancelLabel} onCancel={onClose}>
        <SubmitButton variant={confirmVariant} pendingLabel={pendingLabel}>
          {confirmLabel}
        </SubmitButton>
      </DialogActions>
    </form>
  );
}
