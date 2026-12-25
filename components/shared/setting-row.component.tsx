import type { ReactNode } from "react";

type SettingRowProps = {
  heading?: "h2" | "h3";
  title: string;
  badge?: ReactNode;
  text: string;
  children: ReactNode;
};

export function SettingRow({
  heading: Heading = "h3",
  title,
  badge,
  text,
  children,
}: SettingRowProps) {
  return (
    <div className="flex flex-col items-start gap-x-8 gap-y-4 p-5 sm:p-6 @lg:flex-row @lg:items-center @lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Heading className="font-medium">{title}</Heading>
          {badge}
        </div>
        <p className="mt-1 max-w-prose text-sm text-pretty text-muted">
          {text}
        </p>
      </div>
      {children}
    </div>
  );
}
