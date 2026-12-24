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
  endAction?: ReactNode;
};

export function TextField({
  label,
  hint,
  errors,
  endAction,
  ...props
}: TextFieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <FormField id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          id={id}
          aria-describedby={error || hint ? `${id}-description` : undefined}
          aria-invalid={error ? true : undefined}
          className={`${FIELD_CLASS_NAME} read-only:border-border read-only:bg-background read-only:text-muted read-only:hover:border-border ${endAction ? "pr-11" : ""}`}
          {...props}
        />
        {endAction}
      </div>
    </FormField>
  );
}
