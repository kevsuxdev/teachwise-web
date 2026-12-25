"use client";

import {
  AddEventDialog,
  type AddEventOptions,
} from "@/features/calendar/components/add-event-dialog.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { addDeadline } from "@/features/deadlines/actions/deadline.action";
import { DeadlineInputs } from "@/features/deadlines/components/deadline-inputs.component";

type AddDeadlineProps = AddEventOptions & {
  classes: ClassSummary[];
  defaultClassId?: string;
};

export function AddDeadline({
  classes,
  defaultClassId,
  ...options
}: AddDeadlineProps) {
  return (
    <AddEventDialog
      {...options}
      type="deadline"
      dateName="dueOn"
      action={addDeadline}
    >
      {(fieldErrors) => (
        <DeadlineInputs
          classes={classes}
          defaultClassId={defaultClassId}
          fieldErrors={fieldErrors}
        />
      )}
    </AddEventDialog>
  );
}
