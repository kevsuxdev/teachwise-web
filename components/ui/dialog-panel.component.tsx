import type { ComponentProps } from "react";

export function DialogPanel({
  className = "",
  ...props
}: ComponentProps<"dialog">) {
  return (
    <dialog
      className={`m-auto rounded-2xl border border-border bg-card text-left text-foreground backdrop:bg-black/50 ${className}`}
      {...props}
    />
  );
}
