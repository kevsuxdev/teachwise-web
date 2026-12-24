"use client";

import { useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import {
  createClass,
  updateClass,
} from "@/features/classes/actions/class.action";
import { AcademicPeriodChoice } from "@/features/classes/components/academic-period-choice.component";
import { SubjectChoice } from "@/features/classes/components/subject-choice.component";
import { NEW_RECORD, type Class } from "@/features/classes/types/class.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type ClassFormProps = {
  subjects: Subject[];
  academicPeriods: AcademicPeriod[];
  source?: Class;
  isEditing?: boolean;
};

export function ClassForm(props: ClassFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.source)}>
      <ClassFields {...props} />
    </FreshOnVisit>
  );
}

function ClassFields({
  subjects,
  academicPeriods,
  source,
  isEditing = false,
}: ClassFormProps) {
  const [chosenSubjectId, setSubjectId] = useState(source?.subject.id);
  const [chosenPeriodId, setAcademicPeriodId] = useState(
    isEditing ? source?.academicPeriod.id : undefined,
  );
  const subjectId = chosenSubjectId ?? (subjects.length > 0 ? "" : NEW_RECORD);
  const newestPeriodId = academicPeriods[0]?.id ?? NEW_RECORD;
  const academicPeriodId =
    chosenPeriodId ??
    (newestPeriodId === source?.academicPeriod.id
      ? NEW_RECORD
      : newestPeriodId);
  const [state, action] = useActionState(
    async (_previous: FormState, formData: FormData) => {
      const next =
        isEditing && source
          ? await updateClass(source.id, formData)
          : await createClass(source?.id, formData);

      if (next.values) {
        setSubjectId(next.values.subjectId);
        setAcademicPeriodId(next.values.academicPeriodId);
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <FormColumns
        aside={
          <>
            <SubjectChoice
              subjects={subjects}
              subjectId={subjectId}
              onChange={setSubjectId}
              fieldErrors={state.fieldErrors}
            />
            <AcademicPeriodChoice
              academicPeriods={academicPeriods}
              academicPeriodId={academicPeriodId}
              onChange={setAcademicPeriodId}
              fieldErrors={state.fieldErrors}
            />
          </>
        }
      >
        <FieldGroup>
          <TextField
            label="Class name"
            name="name"
            autoComplete="off"
            defaultValue={source?.name}
            errors={state.fieldErrors?.name}
          />
          <TextField
            label="Section (optional)"
            name="section"
            autoComplete="off"
            defaultValue={source?.section ?? ""}
            errors={state.fieldErrors?.section}
          />
        </FieldGroup>
        <TextField
          label="Schedule (optional)"
          name="scheduleNotes"
          autoComplete="off"
          defaultValue={source?.scheduleNotes ?? ""}
          hint="For example, Mon and Wed, 8:00–9:30, Room 204."
          errors={state.fieldErrors?.scheduleNotes}
        />
        <TextAreaField
          label="Description (optional)"
          name="description"
          rows={3}
          defaultValue={source?.description ?? ""}
          errors={state.fieldErrors?.description}
        />
      </FormColumns>
      <FormActions>
        {isEditing ? (
          <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
        ) : (
          <SubmitButton pendingLabel="Creating…">Create class</SubmitButton>
        )}
        <ButtonLink
          href={source ? `/classes/${source.id}` : "/dashboard"}
          variant="secondary"
        >
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
