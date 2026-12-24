import type { ReactNode } from "react";
import { BackLink } from "@/components/shared/back-link.component";

type PageHeaderProps = {
  back?: { href: string; label: ReactNode };
  icon?: ReactNode;
  title: string;
  titleNote?: string | null;
  description?: ReactNode;
  action?: ReactNode;
};

export function PageHeader({
  back,
  icon,
  title,
  titleNote,
  description,
  action,
}: PageHeaderProps) {
  return (
    <header className="mb-6">
      {back && <BackLink href={back.href}>{back.label}</BackLink>}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-4">
          {icon}
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-balance break-words sm:text-[1.75rem] sm:leading-9">
              {title}
              {titleNote && (
                <span className="font-normal text-muted"> {titleNote}</span>
              )}
            </h1>
            {description && (
              <div className="mt-1 break-words text-muted">{description}</div>
            )}
          </div>
        </div>
        {action}
      </div>
    </header>
  );
}
