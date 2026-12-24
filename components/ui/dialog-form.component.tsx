"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogButton } from "@/components/ui/dialog-button.component";
import {
  DialogFields,
  type DialogFieldsProps,
} from "@/components/ui/dialog-fields.component";

type DialogFormProps = Omit<DialogFieldsProps, "onClose"> & {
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
      {(close) => <DialogFields {...fieldsProps} onClose={close} />}
    </DialogButton>
  );
}
