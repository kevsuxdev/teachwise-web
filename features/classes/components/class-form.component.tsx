"use client";

import {
  startTransition,
  useActionState,
  useLayoutEffect,
  useState,
  type SubmitEvent,
} from "react";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import { createClass } from "@/features/classes/actions/class.action";
import { AcademicPeriodChoice } from "@/features/classes/components/academic-period-choice.component";
import { SubjectChoice } from "@/features/classes/components/subject-choice.component";
import { NEW_RECORD } from "@/features/classes/types/class.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

type ClassFormProps = {
  subjects: Subject[];
  academicPeriods: AcademicPeriod[];
};

export function ClassForm(props: ClassFormProps) {
  const [visit, setVisit] = useState(0);

  useLayoutEffect(() => () => setVisit((current) => current + 1), []);

  return <ClassFields key={visit} {...props} />;
}

function ClassFields({ subjects, academicPeriods }: ClassFormProps) {
  const [chosenSubjectId, setSubjectId] = useState<string>();
  const [chosenPeriodId, setAcademicPeriodId] = useState<string>();
  const subjectId = chosenSubjectId ?? (subjects.length > 0 ? "" : NEW_RECORD);
  const academicPeriodId =
    chosenPeriodId ?? academicPeriods[0]?.id ?? NEW_RECORD;
  const [state, action] = useActionState(
    async (previous: FormState, formData: FormData) => {
      const next = await createClass(previous, formData);

      if (next.values) {
        setSubjectId(next.values.subjectId);
        setAcademicPeriodId(next.values.academicPeriodId);
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );

  function submitWithoutReset(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Class name"
          name="name"
          autoComplete="off"
          errors={state.fieldErrors?.name}
        />
        <TextField
          label="Section (optional)"
          name="section"
          autoComplete="off"
          errors={state.fieldErrors?.section}
        />
      </div>
      <TextField
        label="Schedule (optional)"
        name="scheduleNotes"
        autoComplete="off"
        hint="For example, Mon and Wed, 8:00–9:30, Room 204."
        errors={state.fieldErrors?.scheduleNotes}
      />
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
      <FormActions>
        <SubmitButton pendingLabel="Creating…">Create class</SubmitButton>
        <ButtonLink href="/dashboard" variant="secondary">
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
