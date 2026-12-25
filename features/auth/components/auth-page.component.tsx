import type { ReactNode } from "react";

type AuthPageProps = {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
};

export function AuthPage({
  icon,
  title,
  description,
  footer,
  children,
}: AuthPageProps) {
  return (
    <div className="w-full min-w-0">
      {icon && (
        <span className="mb-4 -ml-1 flex text-link *:size-10">{icon}</span>
      )}
      <h1 className="text-3xl leading-9 font-semibold tracking-tight text-balance">
        {title}
      </h1>
      {description && (
        <p className="mt-3 text-pretty wrap-break-word text-muted">
          {description}
        </p>
      )}
      {children && <div className="mt-7">{children}</div>}
      {footer && (
        <div className="mt-7 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted">
          {footer}
        </div>
      )}
    </div>
  );
}
