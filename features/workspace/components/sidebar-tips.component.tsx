"use client";

import { useState, type ReactNode, type SyntheticEvent } from "react";
import { isSidebarCollapsed } from "@/features/workspace/services/sidebar-state.service";

const GAP = 24;

type Tip = { text: string; top: number; left: number };

export function SidebarTips({ children }: { children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);

  function showTip({ target }: SyntheticEvent) {
    const item =
      target instanceof Element
        ? target.closest<HTMLElement>("a, button")
        : null;
    const label = item?.querySelector<HTMLElement>("[data-label]") ?? item;
    const name = label?.innerText.trim().split("\n")[0];
    const note = item?.querySelector<HTMLElement>("[data-note]")?.dataset.note;

    if (!item || !name || item.closest("[popover]") || !isSidebarCollapsed()) {
      setTip(null);
      return;
    }

    const { top, height, right } = item.getBoundingClientRect();
    setTip({
      text: note ? `${name}, ${note}` : name,
      top: top + height / 2,
      left: right + GAP,
    });
  }

  function hideTip() {
    setTip(null);
  }

  return (
    <div
      className="contents"
      onMouseOver={showTip}
      onMouseLeave={hideTip}
      onFocus={(event) =>
        event.target.matches(":focus-visible") && showTip(event)
      }
      onBlur={hideTip}
      onClick={hideTip}
      onKeyDown={(event) => event.key === "Escape" && hideTip()}
    >
      {children}
      {tip && (
        <span
          aria-hidden
          style={{ top: tip.top, left: tip.left }}
          className="pointer-events-none fixed -translate-y-1/2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-foreground transition-opacity delay-150 duration-150 starting:opacity-0"
        >
          {tip.text}
        </span>
      )}
    </div>
  );
}
