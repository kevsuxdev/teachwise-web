import type { ReactNode } from "react";

const TONES = {
  error: "bg-danger-surface text-danger",
  success: "bg-success-surface text-success",
};

type FormMessageProps = {
  tone: keyof typeof TONES;
  children: ReactNode;
};

export function FormMessage({ tone, children }: FormMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-lg px-4 py-3 ${TONES[tone]}`}
    >
      {children}
    </div>
  );
}
