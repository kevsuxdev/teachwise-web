import { useId, type ReactNode } from "react";

type NavGroupProps = { title: string; children: ReactNode };

export function NavGroup({ title, children }: NavGroupProps) {
  const titleId = useId();

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      className="mt-2 flex flex-col gap-0.5"
    >
      <p className="relative flex h-7 items-center overflow-hidden px-3 text-xs font-medium whitespace-nowrap text-muted before:absolute before:inset-x-3 before:h-px before:bg-border before:opacity-0 before:transition-opacity before:duration-200 collapsed:before:opacity-100">
        <span
          id={titleId}
          className="transition-opacity duration-200 collapsed:opacity-0"
        >
          {title}
        </span>
      </p>
      {children}
    </div>
  );
}
