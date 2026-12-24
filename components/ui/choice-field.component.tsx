type ChoiceFieldProps = {
  legend: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string; description: string }[];
};

export function ChoiceField({
  legend,
  name,
  defaultValue,
  options,
}: ChoiceFieldProps) {
  return (
    <fieldset className="@container min-w-0">
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid gap-3 @lg:grid-cols-2">
        {options.map(({ value, label, description }) => (
          <label
            key={value}
            className="flex cursor-pointer gap-3 rounded-lg border border-field-border px-4 py-3 transition-colors hover:border-foreground has-checked:border-link has-checked:bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-link"
          >
            <input
              type="radio"
              name={name}
              value={value}
              defaultChecked={value === defaultValue}
              className="mt-0.5 size-4 shrink-0 focus-visible:outline-none"
            />
            <span className="min-w-0 text-sm">
              <span className="block font-medium">{label}</span>
              <span className="mt-0.5 block text-pretty text-muted">
                {description}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
