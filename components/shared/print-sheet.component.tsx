import type { ReactNode } from "react";

export function PrintSheet({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-3 sm:p-8 print:border-0 print:bg-transparent print:p-0">
      <div className="mx-auto max-w-3xl rounded-lg border border-border bg-card p-5 sm:p-10 print:max-w-none print:border-0 print:p-0">
        {children}
      </div>
    </div>
  );
}
