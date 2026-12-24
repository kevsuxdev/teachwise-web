"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

type CurrentLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  isCurrent?: boolean;
  includesSubpages?: boolean;
};

export function CurrentLink({
  isCurrent,
  includesSubpages = false,
  ...props
}: CurrentLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <MarkedLink
        {...props}
        isCurrent={isCurrent}
        includesSubpages={includesSubpages}
      />
    </Suspense>
  );
}

function MarkedLink({
  isCurrent,
  includesSubpages,
  ...props
}: CurrentLinkProps) {
  const pathname = usePathname();
  const isMarked =
    isCurrent ??
    (pathname === props.href ||
      (includesSubpages && pathname.startsWith(`${props.href}/`)));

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
