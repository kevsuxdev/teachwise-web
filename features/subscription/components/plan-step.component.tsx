import type { ReactNode } from "react";

type PlanStepProps = {
  isMain?: boolean;
  isLast?: boolean;
  children: ReactNode;
};

export function PlanStep({
  isMain = false,
  isLast = false,
  children,
}: PlanStepProps) {
  return (
    <li className="flex gap-4">
      <span aria-hidden className="flex flex-col items-center pt-1.5">
        <span
          className={`size-3 rounded-full ${isMain ? "bg-primary" : "border-2 border-field-border"}`}
        />
        {!isLast && (
          <span className="mt-1.5 w-0.5 flex-1 rounded-full bg-border" />
        )}
      </span>
      <div className={isLast ? "" : "pb-6"}>{children}</div>
    </li>
  );
}
