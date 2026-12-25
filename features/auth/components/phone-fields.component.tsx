import { FieldGroup } from "@/components/ui/field-group.component";
import { TextField } from "@/components/ui/text-field.component";
import { DEFAULT_PHONE_PREFIX } from "@/features/auth/validations/phone.validation";
import type { FormState } from "@/lib/form-state";

type PhoneFieldsProps = {
  label?: string;
  phonePrefix?: string | null;
  phoneNumber?: string | null;
  errors: FormState["fieldErrors"];
};

export function PhoneFields({
  label = "Phone number",
  phonePrefix,
  phoneNumber,
  errors,
}: PhoneFieldsProps) {
  return (
    <FieldGroup columns="grid-cols-[5.5rem_minmax(0,1fr)]">
      <TextField
        label="Prefix"
        name="phonePrefix"
        type="tel"
        autoComplete="tel-country-code"
        defaultValue={phonePrefix || DEFAULT_PHONE_PREFIX}
        errors={errors?.phonePrefix}
      />
      <TextField
        label={label}
        name="phoneNumber"
        type="tel"
        autoComplete="tel-national"
        placeholder="917 123 4567"
        defaultValue={phoneNumber ?? ""}
        errors={errors?.phoneNumber}
      />
    </FieldGroup>
  );
}
