"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { Modal, type ModalProps } from "@/components/ui/modal.component";

type GuardedModalProps = Omit<ModalProps, "descriptionId" | "onDismiss"> & {
  discardTitle: string;
  discardText: string;
};

export function GuardedModal({
  discardTitle,
  discardText,
  isOpen,
  onClose,
  ...modalProps
}: GuardedModalProps) {
  const discardTextId = useId();
  const [isLeaving, setIsLeaving] = useState(false);

  function stay() {
    setIsLeaving(false);
  }

  function leave() {
    stay();
    onClose();
  }

  return (
    <>
      <Modal
        title={discardTitle}
        descriptionId={discardTextId}
        isOpen={isOpen && isLeaving}
        onClose={stay}
      >
        <p id={discardTextId} className="mb-5 text-pretty text-muted">
          {discardText}
        </p>
        <DialogActions cancelLabel="Keep editing" onCancel={stay}>
          <Button variant="danger" onClick={leave}>
            Discard
          </Button>
        </DialogActions>
      </Modal>
      <Modal
        {...modalProps}
        isOpen={isOpen}
        onClose={onClose}
        onDismiss={() => setIsLeaving(true)}
      />
    </>
  );
}
