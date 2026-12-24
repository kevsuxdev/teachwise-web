import { FieldGroup } from "@/components/ui/field-group.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import type { ResourceFolder } from "@/features/resources/types/resource.type";
import type { FormState } from "@/lib/form-state";

type ResourceFieldsProps = {
  folders: ResourceFolder[];
  folderId?: string;
  tags?: string[];
  fieldErrors: FormState["fieldErrors"];
};

export function ResourceFields({
  folders,
  folderId = "",
  tags = [],
  fieldErrors,
}: ResourceFieldsProps) {
  return (
    <FieldGroup>
      <SelectField
        label="Folder (optional)"
        name="folderId"
        defaultValue={folderId}
        errors={fieldErrors?.folderId}
      >
        <option value="">No folder</option>
        {folders.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <TextField
        label="Tags (optional)"
        name="tags"
        autoComplete="off"
        defaultValue={tags.join(", ")}
        hint="Separate tags with commas."
        errors={fieldErrors?.tags}
      />
    </FieldGroup>
  );
}
