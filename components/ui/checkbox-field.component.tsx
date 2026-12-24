import type { ComponentProps } from "react";

type CheckboxFieldProps = Omit<ComponentProps<"input">, "type"> & {
  label: string;
};

export function CheckboxField({ label, ...props }: CheckboxFieldProps) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm pointer-fine:min-h-8">
      <input type="checkbox" className="size-5 shrink-0" {...props} />
      <span className="min-w-0">{label}</span>
    </label>
  );
}
