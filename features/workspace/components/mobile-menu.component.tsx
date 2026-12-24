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
        className="inset-auto top-18 right-4 w-72 max-w-[calc(100vw-2rem)] rounded-2xl bg-card p-2 text-foreground shadow-xl transition-[opacity,translate] duration-200 ease-out dark:border dark:border-border motion-safe:starting:-translate-y-1 motion-safe:starting:opacity-0"
      >
        {children}
      </div>
    </>
  );
}
