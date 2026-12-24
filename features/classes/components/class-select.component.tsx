import { SelectField } from "@/components/ui/select-field.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { ClassSummary } from "@/features/classes/types/class.type";

type ClassSelectProps = {
  classes: ClassSummary[];
  defaultClassId?: string;
  errors?: string[];
};

export function ClassSelect({
  classes,
  defaultClassId,
  errors,
}: ClassSelectProps) {
  const chosenClass =
    classes.length === 1
      ? classes[0]
      : classes.find(({ id }) => id === defaultClassId);

  return (
    <SelectField
      label="Class"
      name="classId"
      defaultValue={chosenClass?.id ?? ""}
      errors={errors}
    >
      <option value="" disabled>
        Choose a class
      </option>
      {classes.map((option) => (
        <option key={option.id} value={option.id}>
          {getClassLabel(option)}
        </option>
      ))}
    </SelectField>
  );
}
