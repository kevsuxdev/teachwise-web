import type { ReactNode } from "react";

type NewRecordFieldsProps = { legend: string; children: ReactNode };

export function NewRecordFields({ legend, children }: NewRecordFieldsProps) {
  return (
    <fieldset className="rounded-lg border border-border bg-surface p-5">
      <legend className="float-left mb-4 w-full font-semibold">{legend}</legend>
      <div className="clear-both flex flex-col gap-5">{children}</div>
    </fieldset>
  );
}
