"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { createDeadline } from "@/features/deadlines/actions/deadline.action";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

export function DeadlineForm() {
  return (
    <FreshOnVisit>
      <DeadlineFields />
    </FreshOnVisit>
  );
}

function DeadlineFields() {
  const [state, action] = useActionState(createDeadline, INITIAL_FORM_STATE);

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <TextField
        label="What is due"
        name="title"
        autoComplete="off"
        hint="For example, Submit first quarter grades."
        errors={state.fieldErrors?.title}
      />
      <TextField
        label="Due date"
        name="dueOn"
        type="date"
        errors={state.fieldErrors?.dueOn}
      />
      <FormActions>
        <SubmitButton pendingLabel="Adding…">Add deadline</SubmitButton>
        <ButtonLink href="/dashboard" variant="secondary">
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
