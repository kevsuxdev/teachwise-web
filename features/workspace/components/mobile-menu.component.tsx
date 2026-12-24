"use client";

import { useId, type MouseEvent, type ReactNode } from "react";

type MobileMenuProps = {
  trigger: ReactNode;
  children: ReactNode;
};

export function MobileMenu({ trigger, children }: MobileMenuProps) {
  const id = useId();

  function closeOnNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a")) {
      event.currentTarget.hidePopover();
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Menu"
        popoverTarget={id}
        className="-mr-0.5 rounded-full p-0.5"
      >
        {trigger}
      </button>
      <div
        id={id}
        popover="auto"
        onClick={closeOnNavigation}
        className="inset-auto top-18 right-4 max-h-[calc(100dvh-5.5rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl bg-card p-2 text-foreground opacity-0 shadow-xl transition-[opacity,translate,display,overlay] transition-discrete duration-200 ease-out open:opacity-100 open:starting:opacity-0 dark:border dark:border-border motion-safe:-translate-y-2 motion-safe:open:translate-y-0 motion-safe:open:starting:-translate-y-2 motion-reduce:transition-none"
      >
        {children}
      </div>
    </>
  );
}
