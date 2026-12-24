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
import { DialogPanel } from "@/components/ui/dialog-panel.component";

type DialogButtonProps = {
  title: string;
  descriptionId?: string;
  trigger: ReactNode;
  label?: string;
  variant?: ButtonVariant;
  children: (close: () => void) => ReactNode;
};

export function DialogButton({
  title,
  descriptionId,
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
      <DialogPanel
        ref={setDialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <h2 id={titleId} className="mb-4 text-lg font-semibold break-words">
          {title}
        </h2>
        <Fragment key={opening}>{children(() => dialog?.close())}</Fragment>
      </DialogPanel>
    </>
  );
}
