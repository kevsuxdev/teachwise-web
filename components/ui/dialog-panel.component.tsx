import type { ComponentProps } from "react";

export function DialogPanel(props: ComponentProps<"dialog">) {
  return (
    <dialog
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-6 text-left text-foreground backdrop:bg-black/50"
      {...props}
    />
  );
}
