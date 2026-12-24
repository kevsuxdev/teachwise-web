"use client";

import {
  useActionState,
  useId,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import { Button, type ButtonVariant } from "@/components/ui/button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type ConfirmButtonProps = {
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  action: () => Promise<FormState>;
  variant?: ButtonVariant;
  label?: string;
  children: ReactNode;
};

export function ConfirmButton({
  title,
  description,
  confirmLabel,
  pendingLabel,
  action,
  variant = "secondary",
  label,
  children,
}: ConfirmButtonProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction] = useActionState(action, INITIAL_FORM_STATE);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  return (
    <>
      <Button
        variant={variant}
        aria-label={label}
        onClick={() => dialogRef.current?.showModal()}
      >
        {children}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-6 text-left text-foreground backdrop:bg-black/50"
      >
        <h2 id={titleId} className="text-lg font-semibold break-words">
          {title}
        </h2>
        <p className="mt-2 text-pretty whitespace-normal text-muted">
          {description}
        </p>
        <form action={formAction} className="mt-6 flex flex-col gap-4">
          {state.message && (
            <FormMessage tone="error">{state.message}</FormMessage>
          )}
          <div className="flex flex-wrap justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </Button>
            <SubmitButton variant="danger" pendingLabel={pendingLabel}>
              {confirmLabel}
            </SubmitButton>
          </div>
        </form>
      </dialog>
    </>
  );
}
