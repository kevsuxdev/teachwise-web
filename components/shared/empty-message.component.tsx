import type { ReactNode } from "react";

type EmptyMessageProps = {
  icon: ReactNode;
  title: string;
  text: string;
  children?: ReactNode;
};

export function EmptyMessage({
  icon,
  title,
  text,
  children,
}: EmptyMessageProps) {
  return (
    <div className="flex flex-col items-center px-5 py-14 text-center sm:px-6">
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-surface text-link *:size-6">
        {icon}
      </span>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1.5 max-w-sm text-sm text-pretty text-muted">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
