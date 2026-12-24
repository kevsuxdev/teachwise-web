"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { ClassSelect } from "@/features/classes/components/class-select.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import {
  createLessonPlan,
  updateLessonPlan,
} from "@/features/lesson-plans/actions/lesson-plan.action";
import type { LessonPlan } from "@/features/lesson-plans/types/lesson-plan.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type LessonPlanFormProps = {
  classes: ClassSummary[];
  lessonPlan?: LessonPlan;
  defaultClassId?: string;
};

export function LessonPlanForm(props: LessonPlanFormProps) {
  return (
    <FreshOnVisit savedVersion={props.lessonPlan?.updatedAt}>
      <LessonPlanFields {...props} />
    </FreshOnVisit>
  );
}

function LessonPlanFields({
  classes,
  lessonPlan,
  defaultClassId,
}: LessonPlanFormProps) {
  const classId = lessonPlan?.class.id ?? defaultClassId;
  const [state, action] = useActionState(
    lessonPlan ? updateLessonPlan.bind(null, lessonPlan.id) : createLessonPlan,
    INITIAL_FORM_STATE,
  );
  const { fieldErrors } = state;

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      <TextField
        label="Lesson title"
        name="title"
        autoComplete="off"
        defaultValue={lessonPlan?.title}
        errors={fieldErrors?.title}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <ClassSelect
          classes={classes}
          defaultClassId={classId}
          errors={fieldErrors?.classId}
        />
        <TextField
          label="Date (optional)"
          name="taughtOn"
          type="date"
          defaultValue={lessonPlan?.taughtOn ?? ""}
          errors={fieldErrors?.taughtOn}
        />
      </div>
      <TextField
        label="Topic (optional)"
        name="topic"
        autoComplete="off"
        defaultValue={lessonPlan?.topic ?? ""}
        errors={fieldErrors?.topic}
      />
      <TextAreaField
        label="Learning objectives (optional)"
        name="objectives"
        rows={3}
        defaultValue={lessonPlan?.objectives ?? ""}
        hint="What students should be able to do after this lesson."
        errors={fieldErrors?.objectives}
      />
      <TextAreaField
        label="Lesson content (optional)"
        name="content"
        rows={8}
        defaultValue={lessonPlan?.content ?? ""}
        errors={fieldErrors?.content}
      />
      <TextAreaField
        label="Activities and materials (optional)"
        name="activities"
        rows={4}
        defaultValue={lessonPlan?.activities ?? ""}
        errors={fieldErrors?.activities}
      />
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save lesson plan</SubmitButton>
        <ButtonLink
          href={classId ? `/classes/${classId}` : "/dashboard"}
          variant="secondary"
        >
          {lessonPlan ? "Back to class" : "Cancel"}
        </ButtonLink>
        {(state.message || state.status === "error") && (
          <FormMessage tone={state.status === "success" ? "success" : "error"}>
            {state.message ?? "Nothing was saved yet. Fix the marked fields."}
          </FormMessage>
        )}
      </FormActions>
    </form>
  );
}
