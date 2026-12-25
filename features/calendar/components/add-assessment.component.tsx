"use client";

import { addAssessment } from "@/features/assessments/actions/assessment.action";
import {
  AssessmentInputs,
  type AssessmentDefaults,
} from "@/features/assessments/components/assessment-inputs.component";
import { AddEventDialog } from "@/features/calendar/components/add-event-dialog.component";
import { ClassRequiredDialog } from "@/features/calendar/components/class-required-dialog.component";

export function AddAssessment(props: AssessmentDefaults) {
  if (props.classes.length === 0) {
    return <ClassRequiredDialog />;
  }

  return (
    <AddEventDialog type="assessment" dateName="heldOn" action={addAssessment}>
      {(fieldErrors) => (
        <AssessmentInputs {...props} fieldErrors={fieldErrors} />
      )}
    </AddEventDialog>
  );
}
