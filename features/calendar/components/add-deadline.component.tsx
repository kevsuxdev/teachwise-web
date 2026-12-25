"use client";

import { AddEventDialog } from "@/features/calendar/components/add-event-dialog.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { addDeadline } from "@/features/deadlines/actions/deadline.action";
import { DeadlineInputs } from "@/features/deadlines/components/deadline-inputs.component";

type AddDeadlineProps = { classes: ClassSummary[]; defaultClassId?: string };

export function AddDeadline(props: AddDeadlineProps) {
  return (
    <AddEventDialog type="deadline" dateName="dueOn" action={addDeadline}>
      {(fieldErrors) => <DeadlineInputs {...props} fieldErrors={fieldErrors} />}
    </AddEventDialog>
  );
}
