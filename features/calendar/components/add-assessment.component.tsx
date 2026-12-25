"use client";

import { addAssessment } from "@/features/assessments/actions/assessment.action";
import {
  AssessmentInputs,
  type AssessmentDefaults,
} from "@/features/assessments/components/assessment-inputs.component";
import {
  AddEventDialog,
  type AddEventOptions,
} from "@/features/calendar/components/add-event-dialog.component";
import { ClassRequiredDialog } from "@/features/calendar/components/class-required-dialog.component";

type AddAssessmentProps = AddEventOptions & AssessmentDefaults;

export function AddAssessment({
  opensMonth,
  trigger,
  ...defaults
}: AddAssessmentProps) {
  if (defaults.classes.length === 0) {
    return <ClassRequiredDialog />;
  }

  return (
    <AddEventDialog
      type="assessment"
      dateName="heldOn"
      opensMonth={opensMonth}
      trigger={trigger}
      action={addAssessment}
    >
      {(fieldErrors) => (
        <AssessmentInputs {...defaults} fieldErrors={fieldErrors} />
      )}
    </AddEventDialog>
  );
}
