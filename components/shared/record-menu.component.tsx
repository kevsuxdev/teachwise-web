"use client";

import { useId, useState, type ReactNode } from "react";
import { PencilIcon } from "@/components/icons/pencil.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { useRemovalNotice } from "@/components/shared/removal-notice.component";
import { ActionMenu } from "@/components/ui/action-menu.component";
import { ConfirmForm } from "@/components/ui/confirm-form.component";
import { Modal } from "@/components/ui/modal.component";
import type { FormState } from "@/lib/form-state";

type RecordMenuProps = {
  noun: string;
  name: string;
  buttonClassName: string;
  warning: ReactNode;
  removeAction: () => Promise<FormState>;
  renderForm: (close: () => void) => ReactNode;
  children: ReactNode;
};

export function RecordMenu({
  noun,
  name,
  buttonClassName,
  warning,
  removeAction,
  renderForm,
  children,
}: RecordMenuProps) {
  const descriptionId = useId();
  const announceRemoval = useRemovalNotice();
  const [openDialog, setOpenDialog] = useState<"edit" | "delete" | null>(null);

  function closeDialog() {
    setOpenDialog(null);
  }

  async function removeRecord(): Promise<FormState> {
    const result = await removeAction();

    if (result.status === "success") {
      closeDialog();
      announceRemoval(name);
    }

    return result;
  }

  return (
    <>
      <ActionMenu
        label={`Options for ${name}`}
        buttonClassName={buttonClassName}
        actions={[
          {
            label: `Edit ${noun}`,
            icon: <PencilIcon className="size-5" />,
            onSelect: () => setOpenDialog("edit"),
          },
          {
            label: `Delete ${noun}`,
            icon: <TrashIcon className="size-5" />,
            isDanger: true,
            onSelect: () => setOpenDialog("delete"),
          },
        ]}
      >
        {children}
      </ActionMenu>
      {openDialog === "edit" && (
        <Modal title={`Edit ${noun}`} isOpen onClose={closeDialog}>
          {renderForm(closeDialog)}
        </Modal>
      )}
      {openDialog === "delete" && (
        <Modal
          title={`Delete ${name}?`}
          descriptionId={descriptionId}
          isOpen
          onClose={closeDialog}
        >
          <ConfirmForm
            description={warning}
            descriptionId={descriptionId}
            confirmLabel={`Delete ${noun}`}
            pendingLabel="Deleting…"
            action={removeRecord}
            onClose={closeDialog}
          />
        </Modal>
      )}
    </>
  );
}
