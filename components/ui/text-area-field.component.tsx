import { useId, type ComponentProps } from "react";
import {
  FIELD_CLASS_NAME,
  FormField,
} from "@/components/ui/form-field.component";

type TextAreaFieldProps = Omit<ComponentProps<"textarea">, "id"> & {
  label: string;
  name: string;
  hint?: string;
  errors?: string[];
};

export function TextAreaField({
  label,
  hint,
  errors,
  rows = 5,
  ...props
}: TextAreaFieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <FormField id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        rows={rows}
        style={{ minHeight: `calc(${rows}lh + 1.375rem)` }}
        aria-describedby={error || hint ? `${id}-description` : undefined}
        aria-invalid={error ? true : undefined}
        className={`${FIELD_CLASS_NAME} field-sizing-content grow resize-y py-2.5 leading-relaxed`}
        {...props}
      />
    </FormField>
  );
}
