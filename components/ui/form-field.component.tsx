import type { ReactNode } from "react";

export const FIELD_CLASS_NAME =
  "min-h-11 w-full rounded-lg border border-field-border bg-background px-3 text-base transition-colors placeholder:text-muted hover:border-foreground aria-invalid:border-danger";

type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  labelAction?: ReactNode;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  hint,
  error,
  labelAction,
  children,
}: FormFieldProps) {
  const description = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {labelAction}
      </div>
      {children}
      {description && (
        <p
          id={`${id}-description`}
          className={`text-sm ${error ? "text-danger" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
