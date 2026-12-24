import { SelectField } from "@/components/ui/select-field.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { ChoiceFields } from "@/features/questions/components/choice-fields.component";
import type {
  Question,
  QuestionType,
} from "@/features/questions/types/question.type";
import type { FormState } from "@/lib/form-state";

type AnswerFieldsProps = {
  type: QuestionType;
  question?: Question;
  fieldErrors: FormState["fieldErrors"];
};

export function AnswerFields({
  type,
  question,
  fieldErrors,
}: AnswerFieldsProps) {
  const saved = question?.type === type ? question : undefined;

  if (type === "multiple-choice") {
    return (
      <ChoiceFields
        defaultChoices={saved?.choices ?? []}
        defaultAnswer={saved?.answer ?? null}
        error={fieldErrors?.choices?.[0] ?? fieldErrors?.answer?.[0]}
      />
    );
  }

  if (type === "true-false") {
    return (
      <SelectField
        label="Correct answer"
        name="answer"
        defaultValue={saved?.answer ?? ""}
        errors={fieldErrors?.answer}
      >
        <option value="" disabled>
          Choose the answer
        </option>
        <option value="true">True</option>
        <option value="false">False</option>
      </SelectField>
    );
  }

  const isEssay = type === "essay";

  return (
    <TextAreaField
      label={isEssay ? "Scoring guide (optional)" : "Answer (optional)"}
      name="answer"
      rows={isEssay ? 4 : 2}
      defaultValue={saved?.answer ?? ""}
      hint="Shown only in the answer key."
      errors={fieldErrors?.answer}
    />
  );
}
