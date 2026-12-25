import type { ComponentProps } from "react";

export function DialogPanel(props: ComponentProps<"dialog">) {
  return (
    <dialog
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-6 text-left text-foreground backdrop:bg-black/50 motion-safe:transition-[opacity,translate,scale] motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-opacity motion-safe:backdrop:duration-250 motion-safe:open:starting:translate-y-3 motion-safe:open:starting:scale-97 motion-safe:open:starting:opacity-0 motion-safe:open:starting:backdrop:opacity-0"
      {...props}
    />
  );
}
