"use client";

import { BookmarkIcon } from "@/components/icons/bookmark.icon";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { TextField } from "@/components/ui/text-field.component";
import { createLessonTemplate } from "@/features/lesson-plans/actions/lesson-template.action";
import type { LessonPlan } from "@/features/lesson-plans/types/lesson-plan.type";

type TemplateButtonProps = { lessonPlan: Pick<LessonPlan, "id" | "title"> };

export function TemplateButton({ lessonPlan }: TemplateButtonProps) {
  return (
    <DialogForm
      title="Save as a template"
      variant="option"
      trigger={
        <>
          <BookmarkIcon className="size-5 shrink-0" />
          Save as template
        </>
      }
      submitLabel="Save template"
      action={createLessonTemplate.bind(null, lessonPlan.id)}
    >
      {(fieldErrors) => (
        <>
          <p className="text-pretty text-muted">
            Keeps the saved objectives, content and activities, so you can start
            other lessons from them.
          </p>
          <TextField
            label="Template name"
            name="name"
            autoComplete="off"
            defaultValue={lessonPlan.title}
            errors={fieldErrors?.name}
          />
        </>
      )}
    </DialogForm>
  );
}
