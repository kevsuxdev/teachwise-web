"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SelectField } from "@/components/ui/select-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { ClassSummary } from "@/features/classes/types/class.type";
import {
  createDeadline,
  updateDeadline,
} from "@/features/deadlines/actions/deadline.action";
import type { Deadline } from "@/features/deadlines/types/deadline.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type DeadlineFormProps = {
  classes: ClassSummary[];
  deadline?: Deadline;
  returnPath: string;
  isFromCalendar?: boolean;
};

export function DeadlineForm(props: DeadlineFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.deadline)}>
      <DeadlineFields {...props} />
    </FreshOnVisit>
  );
}

function DeadlineFields({
  classes,
  deadline,
  returnPath,
  isFromCalendar = false,
}: DeadlineFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    deadline
      ? updateDeadline.bind(null, deadline.id)
      : createDeadline.bind(null, isFromCalendar),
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
      <FieldGroup columns="@3xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <TextField
          label="What is due"
          name="title"
          autoComplete="off"
          defaultValue={deadline?.title}
          hint="For example, Submit first quarter grades."
          errors={fieldErrors?.title}
        />
        <TextField
          label="Due date"
          name="dueOn"
          type="date"
          defaultValue={deadline?.dueOn}
          errors={fieldErrors?.dueOn}
        />
        <SelectField
          label="Class (optional)"
          name="classId"
          defaultValue={deadline?.class?.id ?? ""}
          errors={fieldErrors?.classId}
        >
          <option value="">No class</option>
          {classes.map((option) => (
            <option key={option.id} value={option.id}>
              {getClassLabel(option)}
            </option>
          ))}
        </SelectField>
      </FieldGroup>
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
