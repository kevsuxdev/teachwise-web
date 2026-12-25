import type { ReactNode } from "react";

type PageTabsProps = { label: string; children: ReactNode };

export function PageTabs({ label, children }: PageTabsProps) {
  return (
    <nav
      aria-label={label}
      className="mb-6 flex gap-1 overflow-x-auto border-b border-border max-sm:justify-between max-sm:*:text-[0.8125rem] sm:gap-6 print:hidden"
    >
      {children}
    </nav>
  );
}
