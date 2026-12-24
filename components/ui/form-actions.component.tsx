import type { ReactNode } from "react";

export function FormActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap gap-3 border-t border-border pt-5">
      {children}
    </div>
  );
}
