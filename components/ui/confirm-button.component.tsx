"use client";

import { useId, type ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import {
  ConfirmForm,
  type ConfirmFormProps,
} from "@/components/ui/confirm-form.component";
import { DialogButton } from "@/components/ui/dialog-button.component";

type ConfirmButtonProps = Omit<
  ConfirmFormProps,
  "descriptionId" | "onClose"
> & {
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
  const descriptionId = useId();

  return (
    <DialogButton
      title={title}
      descriptionId={descriptionId}
      variant={variant}
      label={label}
      trigger={children}
    >
      {(close) => (
        <ConfirmForm
          {...formProps}
          descriptionId={descriptionId}
          onClose={close}
        />
      )}
    </DialogButton>
  );
}
