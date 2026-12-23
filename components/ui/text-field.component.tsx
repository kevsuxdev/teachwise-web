import { useId, type ComponentProps, type ReactNode } from "react";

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
  const description = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {labelAction}
      </div>
      <input
        id={id}
        aria-describedby={description ? `${id}-description` : undefined}
        aria-invalid={error ? true : undefined}
        className="min-h-11 w-full rounded-lg border border-field-border bg-background px-3 text-base transition-colors placeholder:text-muted hover:border-foreground read-only:border-border read-only:bg-surface read-only:text-muted read-only:hover:border-border aria-invalid:border-danger"
        {...props}
      />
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
