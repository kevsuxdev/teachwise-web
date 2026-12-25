"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import {
  createDeadline,
  updateDeadline,
} from "@/features/deadlines/actions/deadline.action";
import { DeadlineInputs } from "@/features/deadlines/components/deadline-inputs.component";
import type { Deadline } from "@/features/deadlines/types/deadline.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type DeadlineFormProps = {
  classes: ClassSummary[];
  deadline?: Deadline;
  returnPath: string;
};

export function DeadlineForm(props: DeadlineFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.deadline)}>
      <DeadlineFields {...props} />
    </FreshOnVisit>
  );
}

function DeadlineFields({ classes, deadline, returnPath }: DeadlineFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    deadline ? updateDeadline.bind(null, deadline.id) : createDeadline,
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <DeadlineInputs
        classes={classes}
        deadline={deadline}
        fieldErrors={fieldErrors}
      />
      <FormActions>
        <SubmitButton pendingLabel={deadline ? "Saving…" : "Adding…"}>
          {deadline ? "Save changes" : "Add deadline"}
        </SubmitButton>
        <ButtonLink href={returnPath} variant="secondary">
          {deadline ? "Back to the calendar" : "Cancel"}
        </ButtonLink>
      </FormActions>
    </form>
  );
}
