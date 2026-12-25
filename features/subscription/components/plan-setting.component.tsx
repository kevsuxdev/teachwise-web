import type { ReactNode } from "react";

type PlanSettingProps = {
  title: string;
  badge?: ReactNode;
  text: string;
  children: ReactNode;
};

export function PlanSetting({
  title,
  badge,
  text,
  children,
}: PlanSettingProps) {
  return (
    <div className="flex flex-col items-start gap-x-6 gap-y-4 p-5 sm:p-6 @lg:flex-row @lg:items-center @lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="font-medium">{title}</h2>
          {badge}
        </div>
        <p className="mt-1 text-sm text-pretty text-muted">{text}</p>
      </div>
      {children}
    </div>
  );
}
