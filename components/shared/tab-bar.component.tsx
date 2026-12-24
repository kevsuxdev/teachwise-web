import type { ReactNode } from "react";

type TabBarProps = { label: string; summary?: string; children: ReactNode };

export function TabBar({ label, summary, children }: TabBarProps) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4 border-b border-border print:hidden">
      <nav aria-label={label} className="flex gap-6">
        {children}
      </nav>
      {summary && <p className="text-sm text-muted tabular-nums">{summary}</p>}
    </div>
  );
}
