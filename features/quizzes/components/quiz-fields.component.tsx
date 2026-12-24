import { FieldGroup } from "@/components/ui/field-group.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { MarkdownField } from "@/components/ui/markdown-field.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import type { FormState } from "@/lib/form-state";

type QuizFieldsProps = {
  quiz?: QuizSummary;
  subjects: Subject[];
  fieldErrors: FormState["fieldErrors"];
};

export function QuizFields({ quiz, subjects, fieldErrors }: QuizFieldsProps) {
  return (
    <FormColumns
      aside={
        <FieldGroup>
          <SelectField
            label="Subject (optional)"
            name="subjectId"
            defaultValue={quiz?.subject?.id ?? ""}
            errors={fieldErrors?.subjectId}
          >
            <option value="">No subject</option>
            {subjects.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </SelectField>
          <TextField
            label="Minutes allowed (optional)"
            name="timeLimitMinutes"
            inputMode="numeric"
            autoComplete="off"
            defaultValue={quiz?.timeLimitMinutes ?? ""}
            errors={fieldErrors?.timeLimitMinutes}
          />
        </FieldGroup>
      }
    >
      <TextField
        label="Title"
        name="title"
        autoComplete="off"
        defaultValue={quiz?.title}
        errors={fieldErrors?.title}
      />
      <MarkdownField
        hasHeadings={false}
        label="Instructions (optional)"
        name="instructions"
        rows={3}
        defaultValue={quiz?.instructions ?? ""}
        hint="Printed at the top of the student copy."
        errors={fieldErrors?.instructions}
      />
    </FormColumns>
  );
}
