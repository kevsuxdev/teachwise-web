import Link from "next/link";
import { MenuIcon } from "@/components/icons/menu.icon";
import { Logo } from "@/components/shared/logo.component";
import { CurrentLink } from "@/components/ui/current-link.component";
import { MenuButton } from "@/components/ui/menu-button.component";
import { SignInLink } from "@/features/marketing/components/sign-in-link.component";
import { StartLink } from "@/features/marketing/components/start-link.component";
import { SITE_LINKS } from "@/features/marketing/services/site-links.service";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-card print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-6">
        <Link href="/" aria-label="Teachwise home" className="rounded-sm">
          <Logo className="h-7 w-auto shrink-0" />
        </Link>
        <nav aria-label="Main" className="ml-8 hidden gap-1 lg:flex">
          {SITE_LINKS.map(({ href, label }) => (
            <CurrentLink
              key={href}
              href={href}
              className="flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:text-foreground aria-[current=page]:text-link"
            >
              {label}
            </CurrentLink>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <SignInLink />
          <StartLink />
        </div>
        <div className="-mr-3 ml-auto sm:ml-2 lg:hidden">
          <MenuButton
            trigger={
              <>
                <MenuIcon className="size-5 shrink-0" />
                Menu
              </>
            }
            triggerClassName="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium aria-expanded:bg-surface"
            panelClassName="fixed top-17 right-4 w-72 max-w-[calc(100vw-2rem)] p-2"
          >
            <nav aria-label="Menu" className="flex flex-col">
              {SITE_LINKS.map(({ href, label }) => (
                <CurrentLink
                  key={href}
                  href={href}
                  className="flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-surface aria-[current=page]:text-link"
                >
                  {label}
                </CurrentLink>
              ))}
            </nav>
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-2 sm:hidden">
              <StartLink />
              <SignInLink />
            </div>
          </MenuButton>
        </div>
      </div>
    </header>
  );
}
