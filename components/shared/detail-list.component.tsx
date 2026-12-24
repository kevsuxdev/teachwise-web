import type { ReactNode } from "react";

type Detail = { label: string; icon?: ReactNode; value: ReactNode };

export function DetailList({ details }: { details: Detail[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {details
        .filter(({ value }) => value)
        .map(({ label, icon, value }) => (
          <li key={label} className="flex min-w-0 gap-1.5">
            {icon && (
              <span className="flex h-5 shrink-0 items-center text-muted *:size-4">
                {icon}
              </span>
            )}
            <span className="min-w-0 break-words">
              <span className="sr-only">{label}: </span>
              {value}
            </span>
          </li>
        ))}
    </ul>
  );
}
