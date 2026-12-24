import Link from "next/link";
import type { ReactNode } from "react";

type AssessmentRowProps = { id: string; title: string; children: ReactNode };

export function AssessmentRow({ id, title, children }: AssessmentRowProps) {
  return (
    <li className="relative px-5 py-3 transition-colors hover:bg-surface/60 sm:px-6">
      <Link
        href={`/assessments/${id}`}
        className="font-medium break-words after:absolute after:inset-0"
      >
        {title}
      </Link>
      <p className="text-sm break-words text-muted first-letter:uppercase">
        {children}
      </p>
    </li>
  );
}
