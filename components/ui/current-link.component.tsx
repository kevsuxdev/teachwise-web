"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ComponentProps } from "react";

type CurrentLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  includesSubpages?: boolean;
};

export function CurrentLink({
  includesSubpages = false,
  ...props
}: CurrentLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <MarkedLink {...props} includesSubpages={includesSubpages} />
    </Suspense>
  );
}

function MarkedLink({ includesSubpages, ...props }: CurrentLinkProps) {
  const pathname = usePathname();
  const isCurrent =
    pathname === props.href ||
    (includesSubpages && pathname.startsWith(`${props.href}/`));

  return <Link aria-current={isCurrent ? "page" : undefined} {...props} />;
}
