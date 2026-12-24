"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

type CurrentLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  isCurrent?: boolean;
  includesSubpages?: boolean;
  alsoCurrentFor?: string[];
  neverCurrentFor?: string[];
};

export function CurrentLink({
  isCurrent,
  includesSubpages = false,
  alsoCurrentFor = [],
  neverCurrentFor = [],
  ...props
}: CurrentLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <MarkedLink
        {...props}
        isCurrent={isCurrent}
        includesSubpages={includesSubpages}
        alsoCurrentFor={alsoCurrentFor}
        neverCurrentFor={neverCurrentFor}
      />
    </Suspense>
  );
}

function MarkedLink({
  isCurrent,
  includesSubpages,
  alsoCurrentFor = [],
  neverCurrentFor = [],
  ...props
}: CurrentLinkProps) {
  const pathname = usePathname();
  const isWithin = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);
  const isMarked =
    isCurrent ??
    ((pathname === props.href ||
      (includesSubpages && isWithin(props.href)) ||
      alsoCurrentFor.some(isWithin)) &&
      !neverCurrentFor.some(isWithin));

  return (
    <Link
      ref={isMarked ? scrollIntoRow : undefined}
      aria-current={isMarked ? "page" : undefined}
      {...props}
    />
  );
}

function scrollIntoRow(link: HTMLAnchorElement | null): void {
  const row = link?.parentElement;

  if (link && row) {
    const hiddenWidth =
      link.getBoundingClientRect().right - row.getBoundingClientRect().right;
    row.scrollLeft += Math.max(hiddenWidth, 0);
  }
}
