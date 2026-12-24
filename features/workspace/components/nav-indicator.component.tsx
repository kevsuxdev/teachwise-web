"use client";

import { useLayoutEffect, useRef } from "react";

export function NavIndicator() {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const indicator = ref.current;
    const nav = indicator?.parentElement;

    if (!indicator || !nav) {
      return;
    }

    const follow = () => followCurrentLink(nav, indicator);
    const resizes = new ResizeObserver(follow);
    const changes = new MutationObserver(follow);

    follow();
    findCurrentLink(nav)?.scrollIntoView({ block: "nearest" });
    resizes.observe(nav);
    changes.observe(nav, {
      subtree: true,
      childList: true,
      attributeFilter: ["aria-current"],
    });

    return () => {
      resizes.disconnect();
      changes.disconnect();
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className="absolute inset-x-0 top-0 rounded-lg border border-transparent bg-surface opacity-0 transition-none duration-250 ease-out motion-safe:in-data-ready:transition-[translate]"
    />
  );
}

function findCurrentLink(nav: HTMLElement): HTMLElement | null {
  return nav.querySelector('[aria-current="page"]');
}

function followCurrentLink(nav: HTMLElement, indicator: HTMLElement): void {
  const link = findCurrentLink(nav);

  if (!link?.offsetHeight) {
    indicator.style.opacity = "0";
    return;
  }

  indicator.style.height = `${link.offsetHeight}px`;
  indicator.style.translate = `0 ${link.offsetTop}px`;
  indicator.style.opacity = "1";
  indicator.getBoundingClientRect();
  nav.dataset.ready = "";
}
