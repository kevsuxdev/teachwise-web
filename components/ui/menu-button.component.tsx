"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
  type ToggleEvent,
} from "react";

const EDGE = 16;
const GAP = 6;
const PANEL_WIDTH = 240;

type MenuButtonProps = {
  trigger: ReactNode;
  triggerClassName: string;
  panelClassName: string;
  isAnchored?: boolean;
  children: ReactNode;
};

export function MenuButton({
  trigger,
  triggerClassName,
  panelClassName,
  isAnchored = false,
  children,
}: MenuButtonProps) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;

    function closeWithDialog() {
      panel?.togglePopover(false);
      triggerRef.current?.focus({ preventScroll: true });
    }

    panel?.addEventListener("close", closeWithDialog, { capture: true });
    return () =>
      panel?.removeEventListener("close", closeWithDialog, { capture: true });
  }, []);

  function placeAtTrigger({ newState, currentTarget }: ToggleEvent) {
    const trigger = triggerRef.current;

    if (!isAnchored || newState !== "open" || !trigger) {
      return;
    }

    const { left, right, bottom } = trigger.getBoundingClientRect();
    const { clientWidth } = document.documentElement;
    const isRightAligned = right >= PANEL_WIDTH + EDGE;
    const { style } = currentTarget as HTMLElement;

    style.top = `${bottom + window.scrollY + GAP}px`;
    style.left = isRightAligned ? "auto" : `${left}px`;
    style.right = isRightAligned ? `${clientWidth - right}px` : "auto";
  }

  function closeOnNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a")) {
      event.currentTarget.hidePopover();
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        popoverTarget={id}
        className={triggerClassName}
      >
        {trigger}
      </button>
      <div
        ref={panelRef}
        id={id}
        popover="auto"
        onBeforeToggle={placeAtTrigger}
        onClick={closeOnNavigation}
        className={`inset-auto overflow-y-auto rounded-xl border border-border bg-card text-foreground opacity-0 shadow-lg transition-[opacity,display,overlay] transition-discrete duration-150 ease-out open:opacity-100 open:starting:opacity-0 has-[dialog[open]]:opacity-0 motion-reduce:transition-none ${panelClassName}`}
      >
        {children}
      </div>
    </>
  );
}
