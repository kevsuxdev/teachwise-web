import { FieldGroup } from "@/components/ui/field-group.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { ClassSummary } from "@/features/classes/types/class.type";
import type { Deadline } from "@/features/deadlines/types/deadline.type";
import type { FormState } from "@/lib/form-state";

type DeadlineInputsProps = {
  classes: ClassSummary[];
  deadline?: Deadline;
  defaultClassId?: string;
  fieldErrors: FormState["fieldErrors"];
};

export function DeadlineInputs({
  classes,
  deadline,
  defaultClassId = deadline?.class?.id,
  fieldErrors,
}: DeadlineInputsProps) {
  return (
    <FieldGroup columns="@3xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <TextField
        label="What is due"
        name="title"
        autoComplete="off"
        defaultValue={deadline?.title}
        hint="For example, Submit first quarter grades."
        errors={fieldErrors?.title}
      />
      <TextField
        label="Due date"
        name="dueOn"
        type="date"
        defaultValue={deadline?.dueOn}
        errors={fieldErrors?.dueOn}
      />
      <SelectField
        label="Class (optional)"
        name="classId"
        defaultValue={defaultClassId ?? ""}
        errors={fieldErrors?.classId}
      >
        <option value="">No class</option>
        {classes.map((option) => (
          <option key={option.id} value={option.id}>
            {getClassLabel(option)}
          </option>
        ))}
      </SelectField>
    </FieldGroup>
  );
}
