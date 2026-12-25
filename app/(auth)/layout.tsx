import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { AuthPanel } from "@/features/auth/components/auth-panel.component";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid flex-1 bg-card max-lg:grid-rows-[auto_1fr] lg:grid-cols-[5fr_6fr]">
      <header className="rail flex h-14 items-center justify-between bg-card px-6 text-foreground lg:hidden">
        <Link href="/" aria-label="Teachwise home" className="rounded-sm">
          <Logo isReversed className="h-6 w-auto" />
        </Link>
        <div className="-mr-3">
          <ThemeToggle />
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-124 min-w-0 flex-col px-6 lg:pt-8">
        <header className="hidden items-center justify-between lg:flex">
          <Link href="/" aria-label="Teachwise home" className="rounded-sm">
            <Logo className="h-7 w-auto shrink-0" />
          </Link>
          <div className="-mr-3">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 py-10 sm:items-center">{children}</main>
      </div>
      <div className="hidden p-3 lg:block">
        <AuthPanel />
      </div>
    </div>
  );
}
