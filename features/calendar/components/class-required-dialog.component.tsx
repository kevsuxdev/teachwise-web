"use client";

import { useId, useState } from "react";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { Modal } from "@/components/ui/modal.component";
import { AddEventButton } from "@/features/calendar/components/add-event-button.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";

export function ClassRequiredDialog() {
  const reasonId = useId();
  const [isOpen, setIsOpen] = useState(false);

  function close() {
    setIsOpen(false);
  }

  return (
    <>
      <AddEventButton type="assessment" onClick={() => setIsOpen(true)} />
      <Modal
        title="Create a class first"
        descriptionId={reasonId}
        isOpen={isOpen}
        onClose={close}
        onDismiss={close}
      >
        <p id={reasonId} className="mb-5 text-pretty text-muted">
          An assessment belongs to one of your classes.
        </p>
        <DialogActions onCancel={close}>
          <CreateClassLink />
        </DialogActions>
      </Modal>
    </>
  );
}
