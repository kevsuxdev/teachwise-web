import { TextField } from "@/components/ui/text-field.component";
import type { Assessment } from "@/features/assessments/types/assessment.type";
import type { FormState } from "@/lib/form-state";

type AssessmentScheduleFieldsProps = {
  assessment?: Partial<Pick<Assessment, "heldOn" | "maxScore">>;
  fieldErrors: FormState["fieldErrors"];
};

export function AssessmentScheduleFields({
  assessment,
  fieldErrors,
}: AssessmentScheduleFieldsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField
        label="Date"
        name="heldOn"
        type="date"
        defaultValue={assessment?.heldOn}
        errors={fieldErrors?.heldOn}
      />
      <TextField
        label="Maximum score"
        name="maxScore"
        inputMode="decimal"
        autoComplete="off"
        defaultValue={assessment?.maxScore}
        errors={fieldErrors?.maxScore}
      />
    </div>
  );
}
