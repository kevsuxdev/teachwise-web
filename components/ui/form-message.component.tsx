import type { ReactNode } from "react";
import { AlertIcon } from "@/components/icons/alert.icon";
import { CheckIcon } from "@/components/icons/check.icon";
import { ClockIcon } from "@/components/icons/clock.icon";

const TONES = {
  error: { Icon: AlertIcon, className: "bg-danger-surface text-danger" },
  warning: { Icon: ClockIcon, className: "bg-warning-surface text-warning" },
  success: { Icon: CheckIcon, className: "bg-success-surface text-success" },
};

type FormMessageProps = {
  tone: keyof typeof TONES;
  children: ReactNode;
};

export function FormMessage({ tone, children }: FormMessageProps) {
  const { Icon, className } = TONES[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex gap-2.5 rounded-lg px-3.5 py-3 text-sm ${className}`}
    >
      <Icon className="size-5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
