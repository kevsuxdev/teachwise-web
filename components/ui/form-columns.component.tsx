import type { ReactNode } from "react";

type FormColumnsProps = { aside: ReactNode; children: ReactNode };

export function FormColumns({ aside, children }: FormColumnsProps) {
  return (
    <div className="@container">
      <div className="grid gap-5 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] @3xl:gap-8">
        <div className="flex min-w-0 flex-col gap-5">{children}</div>
        <div className="flex min-w-0 flex-col gap-5 @3xl:border-l @3xl:border-border @3xl:pl-8">
          {aside}
        </div>
      </div>
    </div>
  );
}
