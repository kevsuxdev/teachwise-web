"use client";

import { useId, useLayoutEffect, useState, type ReactNode } from "react";
import { DialogPanel } from "@/components/ui/dialog-panel.component";

type ModalProps = {
  title: string;
  descriptionId?: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({
  title,
  descriptionId,
  isOpen,
  onClose,
  children,
}: ModalProps) {
  const titleId = useId();
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);

  useLayoutEffect(() => {
    if (!isOpen || !dialog) {
      return;
    }

    dialog.showModal();
    return () => dialog.close();
  }, [isOpen, dialog]);

  return (
    <DialogPanel
      ref={setDialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
    >
      <h2 id={titleId} className="mb-4 text-lg font-semibold break-words">
        {title}
      </h2>
      {children}
    </DialogPanel>
  );
}
