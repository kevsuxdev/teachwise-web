import { useId, type ComponentProps } from "react";
import { FormField } from "@/components/ui/form-field.component";

type FileFieldProps = Omit<ComponentProps<"input">, "id" | "type"> & {
  label: string;
  name: string;
  hint?: string;
  errors?: string[];
};

export function FileField({ label, hint, errors, ...props }: FileFieldProps) {
  const id = useId();
  const error = errors?.[0];

  return (
    <FormField id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        type="file"
        aria-describedby={error || hint ? `${id}-description` : undefined}
        aria-invalid={error ? true : undefined}
        className="w-full rounded-lg border border-field-border bg-card p-1.5 text-sm transition-colors file:mr-3 file:min-h-9 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface file:px-3 file:font-medium file:text-foreground hover:border-foreground aria-invalid:border-danger"
        {...props}
      />
    </FormField>
  );
}
