"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { createAssessment } from "@/features/assessments/actions/assessment.action";
import {
  AssessmentInputs,
  type AssessmentDefaults,
} from "@/features/assessments/components/assessment-inputs.component";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export function AssessmentForm(props: AssessmentDefaults) {
  return (
    <FreshOnVisit>
      <AssessmentFields {...props} />
    </FreshOnVisit>
  );
}

function AssessmentFields({
  classes,
  defaultClassId,
  defaultCategories,
  quiz,
}: AssessmentDefaults) {
  const [state, action] = useActionState(createAssessment, INITIAL_FORM_STATE);

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <AssessmentInputs
        classes={classes}
        defaultClassId={defaultClassId}
        defaultCategories={defaultCategories}
        quiz={quiz}
        fieldErrors={state.fieldErrors}
      />
      <FormActions>
        <SubmitButton pendingLabel="Adding…">Add assessment</SubmitButton>
        <ButtonLink
          href={getCancelPath(quiz?.id, defaultClassId)}
          variant="secondary"
        >
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}

function getCancelPath(quizId?: string, classId?: string): string {
  if (quizId) {
    return `/quizzes/${quizId}`;
  }

  return classId ? `/classes/${classId}` : "/dashboard";
}
