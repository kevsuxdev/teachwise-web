"use client";

import { useActionState, type ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { DialogButton } from "@/components/ui/dialog-button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type FieldsProps = {
  action: (formData: FormData) => Promise<FormState>;
  submitLabel: string;
  pendingLabel?: string;
  submitVariant?: ButtonVariant;
  children: (fieldErrors: FormState["fieldErrors"]) => ReactNode;
};

type DialogFormProps = FieldsProps & {
  title: string;
  trigger: ReactNode;
  label?: string;
  variant?: ButtonVariant;
};

export function DialogForm({
  title,
  trigger,
  label,
  variant,
  ...fieldsProps
}: DialogFormProps) {
  return (
    <DialogButton
      title={title}
      trigger={trigger}
      label={label}
      variant={variant}
    >
      {(close) => <FormFields {...fieldsProps} onClose={close} />}
    </DialogButton>
  );
}

function FormFields({
  action,
  submitLabel,
  pendingLabel = "Saving…",
  submitVariant,
  children,
  onClose,
}: FieldsProps & { onClose: () => void }) {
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
