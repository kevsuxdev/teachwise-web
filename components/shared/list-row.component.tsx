import type { ReactNode } from "react";

type ListRowProps = {
  isCompact?: boolean;
  className?: string;
  children: ReactNode;
};

export function ListRow({
  isCompact = false,
  className = "",
  children,
}: ListRowProps) {
  return (
    <li
      className={`relative grid items-center gap-x-4 gap-y-1 px-5 text-sm transition-colors has-[a]:hover:bg-surface/60 sm:px-6 @3xl:gap-x-6 ${isCompact ? "py-1.5" : "py-4 @3xl:py-3"} ${className}`}
    >
      {children}
    </li>
  );
}
