import { SelectField } from "@/components/ui/select-field.component";
import type { AssessmentCategory } from "@/features/gradebook/types/gradebook.type";

type CategorySelectProps = {
  categories: AssessmentCategory[];
  defaultCategoryId?: string | null;
  errors?: string[];
};

export function CategorySelect({
  categories,
  defaultCategoryId,
  errors,
}: CategorySelectProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <SelectField
      label="Category"
      name="categoryId"
      defaultValue={defaultCategoryId ?? ""}
      errors={errors}
    >
      <option value="">No category, not counted in the grade</option>
      {categories.map(({ id, name, weight }) => (
        <option key={id} value={id}>
          {name} ({weight}%)
        </option>
      ))}
    </SelectField>
  );
}
