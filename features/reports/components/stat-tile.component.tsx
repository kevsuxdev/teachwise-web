import type { ReactNode } from "react";
import { AlertIcon } from "@/components/icons/alert.icon";

type StatTileProps = {
  label: string;
  note: string;
  needsAttention?: boolean;
  children: ReactNode;
};

export function StatTile({
  label,
  note,
  needsAttention = false,
  children,
}: StatTileProps) {
  return (
    <div className="bg-card px-5 py-4 sm:px-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight">
        <span>{children}</span>
        {needsAttention && <AlertIcon className="size-5 text-warning" />}
      </dd>
      <dd className="mt-0.5 text-sm text-muted">{note}</dd>
    </div>
  );
}
