import type { ReactNode } from "react";

type ListColumnsProps = { className: string; children: ReactNode };

export function ListColumns({ className, children }: ListColumnsProps) {
  return (
    <div
      aria-hidden
      className={`hidden gap-x-6 border-b border-border px-6 py-2.5 text-sm font-medium text-muted @3xl:grid ${className}`}
    >
      {children}
    </div>
  );
}
