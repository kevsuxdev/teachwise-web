import type { ReactNode } from "react";

type AuthPageProps = {
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthPage({
  title,
  description,
  footer,
  children,
}: AuthPageProps) {
  return (
    <div className="w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-balance">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-pretty text-muted">{description}</p>
      )}
      <div className="mt-8">{children}</div>
      {footer && (
        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted">
          {footer}
        </div>
      )}
    </div>
  );
}
