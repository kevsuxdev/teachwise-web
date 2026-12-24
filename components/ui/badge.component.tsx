import type { ReactNode } from "react";

const TONES = {
  success: "bg-success-surface text-success",
  warning: "bg-warning-surface text-warning",
  danger: "bg-danger-surface text-danger",
  neutral: "bg-surface text-muted",
};

export type BadgeTone = keyof typeof TONES;

type BadgeProps = { tone?: BadgeTone; children: ReactNode };

export function Badge({ tone = "success", children }: BadgeProps) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-sm font-medium whitespace-nowrap ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
