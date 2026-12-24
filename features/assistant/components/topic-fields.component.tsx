import { SelectField } from "@/components/ui/select-field.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import type {
  AssistantTask,
  DraftStart,
} from "@/features/assistant/types/assistant.type";
import type { FormState } from "@/lib/form-state";

const DETAILS_LABELS = {
  lesson: "Objectives or notes (optional)",
  questions: "Notes or source text (optional)",
  activity: "Objectives or notes (optional)",
  rubric: "Criteria or notes (optional)",
  instructions: "Requirements or notes (optional)",
};

type TopicFieldsProps = {
  task: Exclude<AssistantTask, "rewrite">;
  start: DraftStart;
  fieldErrors: FormState["fieldErrors"];
};

export function TopicFields({ task, start, fieldErrors }: TopicFieldsProps) {
  return (
    <>
      <TextField
        label="Topic"
        name="topic"
        autoComplete="off"
        placeholder="Slope of a line"
        defaultValue={start.topic}
        errors={fieldErrors?.topic}
      />
      {task === "questions" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Type of questions"
            name="questionType"
            defaultValue={start.questionType}
          >
            <option value="multiple-choice">Multiple choice</option>
            <option value="true-false">True or false</option>
            <option value="short-answer">Short answer</option>
            <option value="mixed">A mix</option>
          </SelectField>
          <TextField
            label="Number of questions"
            name="questionCount"
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            defaultValue={start.questionCount ?? 5}
            errors={fieldErrors?.questionCount}
          />
        </div>
      )}
      <TextAreaField
        label={DETAILS_LABELS[task]}
        name="details"
        rows={4}
        defaultValue={start.details}
        errors={fieldErrors?.details}
      />
    </>
  );
}
