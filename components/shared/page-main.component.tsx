import type { ReactNode } from "react";

export function PageMain({ children }: { children: ReactNode }) {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="w-full px-4 py-6 outline-none sm:px-6 lg:px-10 lg:py-8 print:table-fixed print:p-0 print:has-data-print-footer:table"
    >
      {children}
    </main>
  );
}
