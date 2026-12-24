import { useId, type ComponentProps, type ReactNode } from "react";
import {
  FIELD_CLASS_NAME,
  FormField,
} from "@/components/ui/form-field.component";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  name: string;
  hint?: string;
  errors?: string[];
  labelAction?: ReactNode;
};

export function TextField({
  label,
  hint,
  errors,
  labelAction,
  ...props
}: TextFieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <FormField
      id={id}
      label={label}
      hint={hint}
      error={error}
      labelAction={labelAction}
    >
      <input
        id={id}
        aria-describedby={error || hint ? `${id}-description` : undefined}
        aria-invalid={error ? true : undefined}
        className={`${FIELD_CLASS_NAME} read-only:border-border read-only:bg-surface read-only:text-muted read-only:hover:border-border`}
        {...props}
      />
    </FormField>
  );
}
