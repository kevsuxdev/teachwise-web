"use client";

import { PencilIcon } from "@/components/icons/pencil.icon";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { TextField } from "@/components/ui/text-field.component";
import { updateAssessment } from "@/features/assessments/actions/assessment.action";
import { AssessmentScheduleFields } from "@/features/assessments/components/assessment-schedule-fields.component";
import { CategorySelect } from "@/features/assessments/components/category-select.component";
import type { Assessment } from "@/features/assessments/types/assessment.type";
import type { AssessmentCategory } from "@/features/gradebook/types/gradebook.type";

type AssessmentEditorProps = {
  assessment: Assessment;
  categories: AssessmentCategory[];
};

export function AssessmentEditor({
  assessment,
  categories,
}: AssessmentEditorProps) {
  return (
    <DialogForm
      title="Edit assessment"
      trigger={
        <>
          <PencilIcon className="size-5 shrink-0" />
          Edit
        </>
      }
      submitLabel="Save assessment"
      action={updateAssessment.bind(null, assessment.id)}
    >
      {(fieldErrors) => (
        <>
          <TextField
            label="Title"
            name="title"
            autoComplete="off"
            defaultValue={assessment.title}
            errors={fieldErrors?.title}
          />
          <CategorySelect
            categories={categories}
            defaultCategoryId={assessment.categoryId}
            errors={fieldErrors?.categoryId}
          />
          <AssessmentScheduleFields
            assessment={assessment}
            fieldErrors={fieldErrors}
          />
        </>
      )}
    </DialogForm>
  );
}
