import Link from "next/link";
import type { ReactNode } from "react";
import { AlertIcon } from "@/components/icons/alert.icon";

type StatTileProps = {
  label: string;
  note: string;
  href?: string;
  needsAttention?: boolean;
  children: ReactNode;
};

export function StatTile({
  label,
  note,
  href,
  needsAttention = false,
  children,
}: StatTileProps) {
  return (
    <div
      className={`relative bg-card px-5 py-4 transition-colors sm:px-6 ${href ? "hover:bg-surface/60" : ""}`}
    >
      <dt className="text-sm text-muted">
        {href ? (
          <Link
            href={href}
            className="font-medium text-link after:absolute after:inset-0 focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-link"
          >
            {label}
          </Link>
        ) : (
          label
        )}
      </dt>
      <dd className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight">
        <span>{children}</span>
        {needsAttention && <AlertIcon className="size-5 text-warning" />}
      </dd>
      <dd className="mt-0.5 text-sm text-muted">{note}</dd>
    </div>
  );
}
