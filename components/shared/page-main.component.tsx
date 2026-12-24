import type { ReactNode } from "react";

export function PageMain({ children }: { children: ReactNode }) {
  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 print:p-0">
      {children}
    </main>
  );
}
