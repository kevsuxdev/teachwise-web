import { useId, type ReactNode } from "react";

type NavGroupProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

export function NavGroup({ title, action, children }: NavGroupProps) {
  const titleId = useId();

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      className="mt-3 flex flex-col gap-0.5"
    >
      <div className="relative flex h-8 items-center justify-between overflow-hidden pl-3 text-xs font-medium whitespace-nowrap text-muted before:pointer-events-none before:absolute before:inset-x-3 before:h-px before:bg-border before:opacity-0 before:transition-opacity before:duration-200 collapsed:before:opacity-100">
        <span
          id={titleId}
          className="transition-opacity duration-200 collapsed:opacity-0"
        >
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}
