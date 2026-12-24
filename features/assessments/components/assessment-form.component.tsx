"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { createAssessment } from "@/features/assessments/actions/assessment.action";
import { ClassSelect } from "@/features/classes/components/class-select.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type AssessmentFormProps = {
  classes: ClassSummary[];
  defaultClassId?: string;
};

export function AssessmentForm(props: AssessmentFormProps) {
  return (
    <FreshOnVisit>
      <AssessmentFields {...props} />
    </FreshOnVisit>
  );
}

function AssessmentFields({ classes, defaultClassId }: AssessmentFormProps) {
  const [state, action] = useActionState(createAssessment, INITIAL_FORM_STATE);

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <TextField
        label="Title"
        name="title"
        autoComplete="off"
        hint="For example, Quiz 1 or Midterm exam."
        errors={state.fieldErrors?.title}
      />
      <ClassSelect
        classes={classes}
        defaultClassId={defaultClassId}
        errors={state.fieldErrors?.classId}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Date"
          name="heldOn"
          type="date"
          errors={state.fieldErrors?.heldOn}
        />
        <TextField
          label="Maximum score"
          name="maxScore"
          inputMode="decimal"
          autoComplete="off"
          errors={state.fieldErrors?.maxScore}
        />
      </div>
      <FormActions>
        <SubmitButton pendingLabel="Adding…">Add assessment</SubmitButton>
        <ButtonLink
          href={defaultClassId ? `/classes/${defaultClassId}` : "/dashboard"}
          variant="secondary"
        >
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
