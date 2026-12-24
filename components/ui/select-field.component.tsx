import { useId, type ComponentProps } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import {
  FIELD_CLASS_NAME,
  FormField,
} from "@/components/ui/form-field.component";

type SelectFieldProps = Omit<ComponentProps<"select">, "id"> & {
  label: string;
  isLabelHidden?: boolean;
  name: string;
  errors?: string[];
};

export function SelectField({
  label,
  isLabelHidden,
  errors,
  ...props
}: SelectFieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <FormField
      id={id}
      label={label}
      isLabelHidden={isLabelHidden}
      error={error}
    >
      <div className="relative">
        <select
          id={id}
          aria-describedby={error ? `${id}-description` : undefined}
          aria-invalid={error ? true : undefined}
          className={`${FIELD_CLASS_NAME} appearance-none truncate pr-10`}
          {...props}
        />
        <ChevronDownIcon className="pointer-events-none absolute inset-y-0 right-3 my-auto size-5 text-muted" />
      </div>
    </FormField>
  );
}
