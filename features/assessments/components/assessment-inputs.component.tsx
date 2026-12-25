"use client";

import { startTransition, useState } from "react";
import { FormColumns } from "@/components/ui/form-columns.component";
import { TextField } from "@/components/ui/text-field.component";
import { AssessmentScheduleFields } from "@/features/assessments/components/assessment-schedule-fields.component";
import { CategorySelect } from "@/features/assessments/components/category-select.component";
import { ClassSelect } from "@/features/classes/components/class-select.component";
import type { ClassSummary } from "@/features/classes/types/class.type";
import { findAssessmentCategories } from "@/features/gradebook/actions/grading-setup.action";
import type { AssessmentCategory } from "@/features/gradebook/types/gradebook.type";
import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import type { FormState } from "@/lib/form-state";

export type AssessmentDefaults = {
  classes: ClassSummary[];
  defaultClassId?: string;
  defaultCategories: AssessmentCategory[];
  quiz?: QuizSummary;
};

type AssessmentInputsProps = AssessmentDefaults & {
  fieldErrors: FormState["fieldErrors"];
};

export function AssessmentInputs({
  classes,
  defaultClassId,
  defaultCategories,
  quiz,
  fieldErrors,
}: AssessmentInputsProps) {
  const [categories, setCategories] = useState(defaultCategories);

  function showCategories(classId: string) {
    setCategories([]);
    startTransition(async () => {
      const found = await findAssessmentCategories(classId).catch(() => []);
      startTransition(() => setCategories(found));
    });
  }

  return (
    <FormColumns
      aside={
        <>
          <ClassSelect
            classes={classes}
            defaultClassId={defaultClassId}
            onChange={showCategories}
            errors={fieldErrors?.classId}
          />
          <CategorySelect
            categories={categories}
            errors={fieldErrors?.categoryId}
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
        errors={fieldErrors?.title}
      />
      <AssessmentScheduleFields
        assessment={quiz && { maxScore: quiz.totalPoints }}
        fieldErrors={fieldErrors}
      />
    </FormColumns>
  );
}
