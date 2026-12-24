import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-success-surface px-2.5 py-0.5 text-sm font-medium text-success">
      {children}
    </span>
  );
}
