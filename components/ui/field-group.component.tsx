import type { ReactNode } from "react";

type FieldGroupProps = { columns?: string; children: ReactNode };

export function FieldGroup({
  columns = "@sm:grid-cols-2",
  children,
}: FieldGroupProps) {
  return (
    <div className="@container">
      <div className={`grid gap-5 ${columns}`}>{children}</div>
    </div>
  );
}
