import Link from "next/link";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import {
  HELP_LINKS,
  SITE_LINKS,
} from "@/features/marketing/services/site-links.service";

const ACCOUNT_LINKS = [
  { href: "/register", label: "Create an account" },
  { href: "/login", label: "Sign in" },
];

const GROUPS = [
  { title: "Teachwise", links: SITE_LINKS },
  { title: "Your account", links: ACCOUNT_LINKS },
  { title: "Help", links: HELP_LINKS },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-6 lg:flex-row lg:justify-between">
        <div className="flex flex-col items-start">
          <Logo className="h-7 w-auto shrink-0" />
          <p className="mt-4 max-w-xs text-sm text-pretty text-muted">
            A workspace for teachers and college professors.
          </p>
          <div className="mt-4 -ml-3">
            <ThemeToggle />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 lg:gap-x-16">
          {GROUPS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-sm font-semibold">{title}</h2>
              <ul className="mt-2">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex min-h-9 items-center rounded-sm text-sm text-muted transition-colors hover:text-link pointer-coarse:min-h-11"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
