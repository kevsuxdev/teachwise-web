import { SelectField } from "@/components/ui/select-field.component";
import { TextAreaField } from "@/components/ui/text-area-field.component";
import type { DraftStart } from "@/features/assistant/types/assistant.type";
import type { FormState } from "@/lib/form-state";

type RewriteFieldsProps = {
  start: DraftStart;
  fieldErrors: FormState["fieldErrors"];
};

export function RewriteFields({ start, fieldErrors }: RewriteFieldsProps) {
  return (
    <>
      <TextAreaField
        label="Text to rewrite"
        name="text"
        rows={8}
        errors={fieldErrors?.text}
      />
      <SelectField label="Make it" name="goal" defaultValue={start.goal}>
        <option value="simpler">Simpler to read</option>
        <option value="clearer">Clearer</option>
        <option value="friendlier">Friendlier</option>
        <option value="formal">More formal</option>
      </SelectField>
    </>
  );
}
