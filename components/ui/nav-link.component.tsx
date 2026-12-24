import type { ComponentProps, ReactNode } from "react";
import { CurrentLink } from "@/components/ui/current-link.component";

type NavLinkProps = Pick<
  ComponentProps<typeof CurrentLink>,
  "href" | "alsoCurrentFor" | "neverCurrentFor"
> & { icon: ReactNode; note?: string | null; children: ReactNode };

export function NavLink({ icon, note, children, ...props }: NavLinkProps) {
  return (
    <CurrentLink
      includesSubpages
      className={`relative flex min-h-11 items-center overflow-hidden rounded-lg text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-surface/60 hover:text-foreground active:bg-surface aria-[current=page]:bg-surface aria-[current=page]:text-link in-data-ready:aria-[current=page]:bg-transparent pointer-fine:min-h-9 ${note === undefined ? "gap-3 px-3" : "gap-2 px-2 py-1"}`}
      {...props}
    >
      {icon}
      {note === undefined ? (
        children
      ) : (
        <span className="min-w-0 flex-1">
          <span data-label className="block truncate">
            {children}
          </span>
          {note && (
            <span
              data-note={note}
              className="block truncate text-xs font-normal text-muted"
            >
              {note}
            </span>
          )}
        </span>
      )}
    </CurrentLink>
  );
}
