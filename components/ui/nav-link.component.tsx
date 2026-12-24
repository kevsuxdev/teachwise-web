"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type NavLinkProps = {
  href: string;
  icon: ReactNode;
  children: ReactNode;
};

export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<NavItem {...props} isCurrent={false} />}>
      <CurrentNavItem {...props} />
    </Suspense>
  );
}

function CurrentNavItem(props: NavLinkProps) {
  return <NavItem {...props} isCurrent={usePathname() === props.href} />;
}

function NavItem({
  href,
  icon,
  children,
  isCurrent,
}: NavLinkProps & { isCurrent: boolean }) {
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground aria-[current=page]:bg-surface aria-[current=page]:text-link pointer-fine:min-h-10"
    >
      {icon}
      {children}
    </Link>
  );
}
