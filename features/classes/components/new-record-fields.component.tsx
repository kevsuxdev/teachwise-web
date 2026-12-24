import type { ReactNode } from "react";

type NewRecordFieldsProps = { legend: string; children: ReactNode };

export function NewRecordFields({ legend, children }: NewRecordFieldsProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-4 font-semibold">{legend}</legend>
      <div className="flex flex-col gap-5">{children}</div>
    </fieldset>
  );
}
