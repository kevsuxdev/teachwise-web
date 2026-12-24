"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FieldGroup } from "@/components/ui/field-group.component";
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
import type {
  LessonPlan,
  LessonPlanStart,
} from "@/features/lesson-plans/types/lesson-plan.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type LessonPlanFormProps = {
  classes: ClassSummary[];
  lessonPlan?: LessonPlan;
  start?: LessonPlanStart;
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
  start,
  defaultClassId,
}: LessonPlanFormProps) {
  const shown = lessonPlan ?? start;
  const isReady = lessonPlan?.status === "ready";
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
      {start?.isAiAssisted && (
        <input type="hidden" name="isAiAssisted" value="true" />
      )}
      <FieldGroup columns="@sm:grid-cols-2 @5xl:grid-cols-[3fr_3fr_2fr_2fr]">
        <TextField
          label="Lesson title"
          name="title"
          autoComplete="off"
          defaultValue={shown?.title}
          errors={fieldErrors?.title}
        />
        <TextField
          label="Topic (optional)"
          name="topic"
          autoComplete="off"
          defaultValue={shown?.topic ?? ""}
          errors={fieldErrors?.topic}
        />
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
      </FieldGroup>
      <FieldGroup columns="@3xl:grid-cols-2 @5xl:grid-cols-3">
        <div className="flex flex-col @3xl:col-span-2 @5xl:col-span-1 *:grow">
          <TextAreaField
            label="Learning objectives (optional)"
            name="objectives"
            rows={3}
            defaultValue={shown?.objectives ?? ""}
            hint="What students should be able to do after this lesson."
            errors={fieldErrors?.objectives}
          />
        </div>
        <TextAreaField
          label="Lesson content (optional)"
          name="content"
          rows={8}
          defaultValue={shown?.content ?? ""}
          errors={fieldErrors?.content}
        />
        <TextAreaField
          label="Activities and materials (optional)"
          name="activities"
          rows={4}
          defaultValue={shown?.activities ?? ""}
          hint={
            lessonPlan
              ? undefined
              : "You can attach files after you save the lesson."
          }
          errors={fieldErrors?.activities}
        />
      </FieldGroup>
      <FormActions>
        <SubmitButton
          name="status"
          value={isReady ? "ready" : "draft"}
          pendingLabel="Saving…"
        >
          {isReady ? "Save changes" : "Save draft"}
        </SubmitButton>
        <SubmitButton
          name="status"
          value={isReady ? "draft" : "ready"}
          variant="secondary"
          pendingLabel="Saving…"
        >
          {isReady ? "Back to draft" : "Mark as ready"}
        </SubmitButton>
        <ButtonLink
          href={classId ? `/classes/${classId}` : "/lesson-plans"}
          variant="quiet"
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
