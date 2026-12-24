import type { ReactNode } from "react";
import { CurrentLink } from "@/components/ui/current-link.component";

type TabLinkProps = {
  href: string;
  isCurrent?: boolean;
  includesSubpages?: boolean;
  children: ReactNode;
};

export function TabLink(props: TabLinkProps) {
  return (
    <CurrentLink
      {...props}
      className="-mb-px flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium whitespace-nowrap text-muted transition-colors hover:text-foreground aria-[current=page]:border-link aria-[current=page]:text-link"
    />
  );
}
