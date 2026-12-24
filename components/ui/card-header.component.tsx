import type { ReactNode } from "react";

type CardHeaderProps = {
  title: string;
  titleId?: string;
  icon?: ReactNode;
  children?: ReactNode;
};

export function CardHeader({
  title,
  titleId,
  icon,
  children,
}: CardHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border px-5 py-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        {icon && (
          <span className="flex shrink-0 text-muted *:size-5">{icon}</span>
        )}
        <h2
          id={titleId}
          className="min-w-0 text-lg leading-6 font-semibold tracking-tight break-words"
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
