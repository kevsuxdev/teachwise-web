import type { ReactNode } from "react";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { ClassPreview } from "@/features/dashboard/components/class-preview.component";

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
        <aside className="sticky top-3 flex h-[calc(100svh-1.5rem)] flex-col justify-center gap-10 overflow-hidden rounded-2xl bg-panel p-10 text-panel-foreground xl:p-16">
          <div>
            <p className="text-4xl leading-[1.1] font-semibold tracking-tight xl:text-5xl">
              Teach smarter.
              <br />
              Manage better.
            </p>
            <p className="mt-5 max-w-md text-lg text-pretty text-panel-muted">
              Your classes, subjects and schedules in one place.
            </p>
          </div>
          <ClassPreview />
        </aside>
      </div>
    </div>
  );
}
