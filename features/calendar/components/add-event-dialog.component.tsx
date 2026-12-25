"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  DialogFields,
  type DialogFieldsProps,
} from "@/components/ui/dialog-fields.component";
import { GuardedModal } from "@/components/ui/guarded-modal.component";
import {
  ADD_LABELS,
  AddEventButton,
  type AddEventButtonProps,
  type NewEventType,
} from "@/features/calendar/components/add-event-button.component";
import { getMonth } from "@/features/calendar/services/calendar-month.service";
import type { FormState } from "@/lib/form-state";

export type AddEventOptions = {
  opensMonth?: boolean;
  trigger?: Pick<AddEventButtonProps, "variant" | "className" | "icon">;
};

type AddEventDialogProps = AddEventOptions &
  Pick<DialogFieldsProps, "action" | "children"> & {
    type: NewEventType;
    dateName: string;
  };

export function AddEventDialog({
  type,
  dateName,
  opensMonth = false,
  trigger,
  action,
  children,
}: AddEventDialogProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  function close() {
    setIsOpen(false);
  }

  async function add(formData: FormData): Promise<FormState> {
    const state = await action(formData);

    if (state.status === "success" && opensMonth) {
      const month = getMonth(String(formData.get(dateName)));
      router.push(`/calendar?month=${month}`, { scroll: false });
    }

    return state;
  }

  return (
    <>
      <AddEventButton
        {...trigger}
        type={type}
        onClick={() => setIsOpen(true)}
      />
      <GuardedModal
        title={ADD_LABELS[type]}
        discardTitle={`Discard this ${type}?`}
        discardText="It hasn’t been added yet, so anything you entered will be lost."
        isOpen={isOpen}
        onClose={close}
      >
        {isOpen && (
          <DialogFields
            action={add}
            submitLabel={`Add ${type}`}
            pendingLabel="Adding…"
            onClose={close}
          >
            {children}
          </DialogFields>
        )}
      </GuardedModal>
    </>
  );
}
