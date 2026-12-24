"use client";

import { startTransition, useActionState, useState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { createAssessment } from "@/features/assessments/actions/assessment.action";
import { AssessmentScheduleFields } from "@/features/assessments/components/assessment-schedule-fields.component";
import { CategorySelect } from "@/features/assessments/components/category-select.component";
import { ClassSelect } from "@/features/classes/components/class-select.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { findAssessmentCategories } from "@/features/gradebook/actions/grading-setup.action";
import type { AssessmentCategory } from "@/features/gradebook/types/gradebook.type";
import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type AssessmentFormProps = {
  classes: ClassSummary[];
  defaultClassId?: string;
  defaultCategories: AssessmentCategory[];
  quiz?: QuizSummary;
};

export function AssessmentForm(props: AssessmentFormProps) {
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
}: AssessmentFormProps) {
  const [categories, setCategories] = useState(defaultCategories);
  const [state, action] = useActionState(createAssessment, INITIAL_FORM_STATE);

  function showCategories(classId: string) {
    setCategories([]);
    startTransition(async () => {
      const found = await findAssessmentCategories(classId).catch(() => []);
      startTransition(() => setCategories(found));
    });
  }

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
            <ClassSelect
              classes={classes}
              defaultClassId={defaultClassId}
              onChange={showCategories}
              errors={state.fieldErrors?.classId}
            />
            <CategorySelect
              categories={categories}
              errors={state.fieldErrors?.categoryId}
            />
          </>
        }
      >
        <TextField
          label="Title"
          name="title"
          autoComplete="off"
          defaultValue={quiz?.title}
          hint="For example, Quiz 1 or Midterm exam."
          errors={state.fieldErrors?.title}
        />
        <AssessmentScheduleFields
          assessment={quiz && { maxScore: quiz.totalPoints }}
          fieldErrors={state.fieldErrors}
        />
      </FormColumns>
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
