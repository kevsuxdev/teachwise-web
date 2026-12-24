import type { ReactNode } from "react";

const TONES = {
  success: "bg-success-surface text-success",
  neutral: "bg-surface text-muted",
};

type BadgeProps = { tone?: keyof typeof TONES; children: ReactNode };

export function Badge({ tone = "success", children }: BadgeProps) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-sm font-medium whitespace-nowrap ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
