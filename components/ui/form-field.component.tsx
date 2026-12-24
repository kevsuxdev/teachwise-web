import type { ReactNode } from "react";

export const FIELD_CLASS_NAME =
  "min-h-11 w-full rounded-lg border border-field-border bg-card px-3 text-base transition-colors placeholder:text-muted hover:border-foreground focus-visible:border-link focus-visible:outline-offset-0 aria-invalid:border-danger pointer-fine:min-h-10 pointer-fine:text-sm";

type FormFieldProps = {
  id: string;
  label: string;
  isLabelHidden?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  isLabelHidden = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  const description = error ?? hint;

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className={isLabelHidden ? "sr-only" : "text-sm font-medium"}
      >
        {label}
      </label>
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
