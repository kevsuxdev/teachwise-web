import { SelectField } from "@/components/ui/select-field.component";
import { findChosenClass } from "@/features/classes/services/class-choice.service";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { ClassSummary } from "@/features/classes/types/class.type";

type ClassSelectProps = {
  classes: ClassSummary[];
  defaultClassId?: string;
  onChange?: (classId: string) => void;
  errors?: string[];
};

export function ClassSelect({
  classes,
  defaultClassId,
  onChange,
  errors,
}: ClassSelectProps) {
  const chosenClass = findChosenClass(classes, defaultClassId);

  return (
    <SelectField
      label="Class"
      name="classId"
      defaultValue={chosenClass?.id ?? ""}
      onChange={onChange && ((event) => onChange(event.target.value))}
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
