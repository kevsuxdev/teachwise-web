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

  return <Link aria-current={isMarked ? "page" : undefined} {...props} />;
}
