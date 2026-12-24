"use client";

import { useActionState, type ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { DialogButton } from "@/components/ui/dialog-button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type ConfirmFormProps = {
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  confirmVariant?: ButtonVariant;
  action: () => Promise<FormState>;
};

type ConfirmButtonProps = ConfirmFormProps & {
  title: string;
  variant?: ButtonVariant;
  label?: string;
  children: ReactNode;
};

export function ConfirmButton({
  title,
  variant,
  label,
  children,
  ...formProps
}: ConfirmButtonProps) {
  return (
    <DialogButton
      title={title}
      variant={variant}
      label={label}
      trigger={children}
    >
      {(close) => <ConfirmForm {...formProps} onClose={close} />}
    </DialogButton>
  );
}

function ConfirmForm({
  description,
  confirmLabel,
  pendingLabel,
  confirmVariant = "danger",
  action,
  onClose,
}: ConfirmFormProps & { onClose: () => void }) {
  const [state, formAction] = useActionState(async () => {
    const next = await action();

    if (next.status === "success") {
      onClose();
    }

    return next;
  }, INITIAL_FORM_STATE);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <p className="text-pretty whitespace-normal text-muted">{description}</p>
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <DialogActions onCancel={onClose}>
        <SubmitButton variant={confirmVariant} pendingLabel={pendingLabel}>
          {confirmLabel}
        </SubmitButton>
      </DialogActions>
    </form>
  );
}
