import { TextAreaField } from "@/components/ui/text-area-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { ImageField } from "@/features/document-header/components/image-field.component";
import { createLogo } from "@/features/document-header/services/image-file.service";
import type { TypedHeader } from "@/features/document-header/types/document-header.type";
import type { FormState } from "@/lib/form-state";

type TypedHeaderFieldsProps = {
  header: TypedHeader;
  errors: FormState["fieldErrors"];
  onChange: (changes: Partial<TypedHeader>) => void;
};

export function TypedHeaderFields({
  header: { name, details, logo },
  errors,
  onChange,
}: TypedHeaderFieldsProps) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-5 rounded-lg border border-border p-4 sm:p-5">
      <legend className="-ml-1 px-1 text-sm text-muted">
        No header image? Type it instead
      </legend>
      <TextField
        label="School or organization"
        name="name"
        autoComplete="organization"
        value={name}
        onChange={(event) => onChange({ name: event.target.value })}
        errors={errors?.name}
      />
      <TextAreaField
        label="Lines below the name (optional)"
        name="details"
        rows={2}
        hint="For example, your department, address or school year."
        value={details}
        onChange={(event) => onChange({ details: event.target.value })}
        errors={errors?.details}
      />
      <ImageField
        label="Logo (optional)"
        hint="PNG or JPEG. It’s made smaller to fit the page."
        removeLabel="Remove logo"
        image={logo}
        readFile={createLogo}
        onChange={(image) => onChange({ logo: image })}
        errors={errors?.logo}
      />
      <input type="hidden" name="logo" value={logo ?? ""} />
    </fieldset>
  );
}
