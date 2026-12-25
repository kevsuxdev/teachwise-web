"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { DialogPanel } from "@/components/ui/dialog-panel.component";

export type ModalProps = {
  title: string;
  descriptionId?: string;
  isOpen: boolean;
  onClose: () => void;
  onDismiss?: () => void;
  children: ReactNode;
};

export function Modal({
  title,
  descriptionId,
  isOpen,
  onClose,
  onDismiss,
  children,
}: ModalProps) {
  const titleId = useId();
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const isPressedOutside = useRef(false);

  useLayoutEffect(() => {
    if (!isOpen || !dialog) {
      return;
    }

    dialog.showModal();
    return () => dialog.close();
  }, [isOpen, dialog]);

  function dismiss(event: SyntheticEvent) {
    event.preventDefault();
    onDismiss?.();
  }

  function dismissOnEscape(event: KeyboardEvent) {
    if (event.key === "Escape") {
      dismiss(event);
    }
  }

  function notePress(event: MouseEvent<HTMLDialogElement>) {
    isPressedOutside.current = isOutside(event);

    if (isPressedOutside.current) {
      event.preventDefault();
    }
  }

  function dismissOnOutsideClick(event: MouseEvent<HTMLDialogElement>) {
    if (isPressedOutside.current && isOutside(event)) {
      dismiss(event);
    }
  }

  return (
    <DialogPanel
      ref={setDialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      {...(onDismiss && {
        onCancel: dismiss,
        onKeyDown: dismissOnEscape,
        onMouseDown: notePress,
        onClick: dismissOnOutsideClick,
      })}
    >
      <h2 id={titleId} className="mb-4 text-lg font-semibold break-words">
        {title}
      </h2>
      {children}
    </DialogPanel>
  );
}

function isOutside({
  target,
  currentTarget,
  clientX,
  clientY,
}: MouseEvent<HTMLDialogElement>): boolean {
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  const isWithin =
    clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;

  return target === currentTarget && !isWithin;
}
