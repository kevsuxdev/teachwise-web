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
      className="relative flex min-h-11 items-center gap-3 overflow-hidden rounded-lg px-3 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-surface/60 hover:text-foreground active:bg-surface aria-[current=page]:bg-surface aria-[current=page]:text-link in-data-ready:aria-[current=page]:bg-transparent pointer-fine:min-h-9"
    >
      {icon}
      {children}
    </CurrentLink>
  );
}
