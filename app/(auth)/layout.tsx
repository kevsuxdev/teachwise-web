import type { ReactNode } from "react";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { AuthPanel } from "@/features/auth/components/auth-panel.component";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid flex-1 bg-card lg:grid-cols-[5fr_6fr]">
      <div className="flex min-w-0 flex-col px-6 py-6 sm:px-10 lg:py-10">
        <header className="flex items-center justify-between">
          <Logo className="h-6 w-auto shrink-0 sm:h-7" />
          <div>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 justify-center py-12 sm:items-center">
          {children}
        </main>
      </div>
      <div className="hidden p-3 lg:block">
        <AuthPanel />
      </div>
    </div>
  );
}
