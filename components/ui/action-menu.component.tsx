"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { MoreIcon } from "@/components/icons/more.icon";

const EDGE = 8;

export type MenuAction = {
  label: string;
  icon: ReactNode;
  isDanger?: boolean;
  onSelect: () => void;
};

type ActionMenuProps = {
  label: string;
  buttonClassName: string;
  actions: MenuAction[];
  children: ReactNode;
};

export function ActionMenu({
  label,
  buttonClassName,
  actions,
  children,
}: ActionMenuProps) {
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    window.addEventListener("scroll", close, { capture: true, passive: true });
    window.addEventListener("resize", close);

    return () => {
      window.removeEventListener("scroll", close, { capture: true });
      window.removeEventListener("resize", close);
    };
  }, [isOpen]);

  function open(opener: HTMLElement | null, x: number, y: number) {
    const menu = menuRef.current;

    if (!menu) {
      return;
    }

    const { clientWidth, clientHeight } = document.documentElement;
    openerRef.current = opener;
    menu.togglePopover(true);
    menu.style.left = `${Math.max(EDGE, Math.min(x, clientWidth - menu.offsetWidth - EDGE))}px`;
    menu.style.top = `${Math.max(EDGE, Math.min(y, clientHeight - menu.offsetHeight - EDGE))}px`;
    getItems(menu)[0]?.focus({ preventScroll: true });
  }

  function close() {
    menuRef.current?.togglePopover(false);
    openerRef.current?.focus({ preventScroll: true });
  }

  function openAtPointer(event: MouseEvent<HTMLDivElement>) {
    const target = event.target instanceof Element ? event.target : null;

    event.preventDefault();
    open(
      target?.closest<HTMLElement>("a, button") ?? null,
      event.clientX,
      event.clientY,
    );
  }

  function toggleAtButton({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    if (isOpen) {
      close();
      return;
    }

    const { left, bottom } = currentTarget.getBoundingClientRect();
    open(currentTarget, left, bottom + 4);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    const items = getItems(event.currentTarget);
    const current = items.findIndex((item) => item === document.activeElement);
    const targets: Record<string, number | undefined> = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: current - 1,
      Home: 0,
      End: -1,
    };
    const target = targets[event.key];

    if (target !== undefined) {
      event.preventDefault();
      items.at(target)?.focus();
    }
  }

  return (
    <>
      <div className="contents" onContextMenu={openAtPointer}>
        {children}
        <button
          type="button"
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onMouseDown={(event) => isOpen && event.preventDefault()}
          onClick={toggleAtButton}
          className={`grid size-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground aria-expanded:bg-surface aria-expanded:text-foreground ${buttonClassName}`}
        >
          <MoreIcon className="size-5" />
        </button>
      </div>
      <div
        ref={menuRef}
        id={menuId}
        role="menu"
        aria-label={label}
        tabIndex={-1}
        popover="manual"
        onToggle={(event) => setIsOpen(event.newState === "open")}
        onKeyDown={handleKeys}
        onContextMenu={(event) => event.preventDefault()}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.togglePopover(false);
          }
        }}
        className="inset-auto m-0 w-48 rounded-xl border border-border bg-card p-1.5 text-foreground shadow-lg"
      >
        {actions.map(({ label: name, icon, isDanger, onSelect }) => (
          <button
            key={name}
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => {
              close();
              onSelect();
            }}
            className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors pointer-fine:min-h-10 ${
              isDanger
                ? "text-danger hover:bg-danger-surface"
                : "hover:bg-surface"
            }`}
          >
            {icon}
            {name}
          </button>
        ))}
      </div>
    </>
  );
}

function getItems(menu: HTMLElement): HTMLElement[] {
  return [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]')];
}
