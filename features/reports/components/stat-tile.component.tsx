import type { ReactNode } from "react";

type StatTileProps = { label: string; note: string; children: ReactNode };

export function StatTile({ label, note, children }: StatTileProps) {
  return (
    <div className="bg-card px-5 py-4 sm:px-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight">{children}</dd>
      <dd className="mt-0.5 text-sm text-muted">{note}</dd>
    </div>
  );
}
