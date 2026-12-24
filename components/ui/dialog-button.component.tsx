"use client";

import {
  Fragment,
  useId,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { Button, type ButtonVariant } from "@/components/ui/button.component";

type DialogButtonProps = {
  title: string;
  trigger: ReactNode;
  label?: string;
  variant?: ButtonVariant;
  children: (close: () => void) => ReactNode;
};

export function DialogButton({
  title,
  trigger,
  label,
  variant = "secondary",
  children,
}: DialogButtonProps) {
  const titleId = useId();
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const [opening, setOpening] = useState(0);

  useLayoutEffect(() => () => dialog?.close(), [dialog]);

  function open() {
    flushSync(() => setOpening((current) => current + 1));
    dialog?.showModal();
  }

  return (
    <>
      <Button variant={variant} aria-label={label} onClick={open}>
        {trigger}
      </Button>
      <dialog
        ref={setDialog}
        aria-labelledby={titleId}
        className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-6 text-left text-foreground backdrop:bg-black/50"
      >
        <h2 id={titleId} className="mb-4 text-lg font-semibold break-words">
          {title}
        </h2>
        <Fragment key={opening}>{children(() => dialog?.close())}</Fragment>
      </dialog>
    </>
  );
}
