import { FieldGroup } from "@/components/ui/field-group.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import {
  DIFFICULTY_LABELS,
  type Question,
} from "@/features/questions/types/question.type";
import type { Subject } from "@/features/subjects/types/subject.type";
import type { FormState } from "@/lib/form-state";

type QuestionSortingFieldsProps = {
  question?: Question;
  subjects: Subject[];
  defaultSubjectId?: string;
  fieldErrors: FormState["fieldErrors"];
};

export function QuestionSortingFields({
  question,
  subjects,
  defaultSubjectId,
  fieldErrors,
}: QuestionSortingFieldsProps) {
  return (
    <FieldGroup>
      <TextField
        label="Points"
        name="points"
        inputMode="decimal"
        autoComplete="off"
        defaultValue={question?.points ?? 1}
        errors={fieldErrors?.points}
      />
      <SelectField
        label="Difficulty (optional)"
        name="difficulty"
        defaultValue={question?.difficulty ?? ""}
        errors={fieldErrors?.difficulty}
      >
        <option value="">Not set</option>
        {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Subject (optional)"
        name="subjectId"
        defaultValue={
          question ? (question.subject?.id ?? "") : defaultSubjectId
        }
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
        label="Topic (optional)"
        name="topic"
        autoComplete="off"
        defaultValue={question?.topic ?? ""}
        errors={fieldErrors?.topic}
      />
    </FieldGroup>
  );
}
