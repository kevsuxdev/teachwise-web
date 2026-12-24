import type { ReactNode } from "react";

export function PageActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-wrap gap-3 *:flex-1 sm:w-auto sm:*:flex-none">
      {children}
    </div>
  );
}
