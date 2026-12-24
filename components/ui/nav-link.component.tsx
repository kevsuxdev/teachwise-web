import type { ReactNode } from "react";
import { CurrentLink } from "@/components/ui/current-link.component";

type NavLinkProps = {
  href: string;
  icon: ReactNode;
  children: ReactNode;
};

export function NavLink({ href, icon, children }: NavLinkProps) {
  return (
    <CurrentLink
      href={href}
      includesSubpages
      className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground aria-[current=page]:bg-surface aria-[current=page]:text-link pointer-fine:min-h-10"
    >
      {icon}
      {children}
    </CurrentLink>
  );
}
