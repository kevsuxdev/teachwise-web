import type { ReactNode } from "react";

type CardHeaderProps = {
  title: string;
  titleId?: string;
  children?: ReactNode;
};

export function CardHeader({ title, titleId, children }: CardHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-border px-5 py-4 sm:px-6">
      <h2 id={titleId} className="min-w-0 font-semibold break-words">
        {title}
      </h2>
      {children}
    </div>
  );
}
