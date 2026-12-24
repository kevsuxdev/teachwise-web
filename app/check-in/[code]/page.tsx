import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/shared/logo.component";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { StudentCheckIn } from "@/features/attendance/components/student-check-in.component";

export const metadata: Metadata = {
  title: "Check in",
  robots: { index: false },
};

export default function CheckInPage({ params }: PageProps<"/check-in/[code]">) {
  return (
    <div className="mx-auto w-full max-w-md px-6 py-6">
      <header className="flex items-center justify-between">
        <Logo className="h-6 w-auto shrink-0" />
        <div>
          <ThemeToggle />
        </div>
      </header>
      <main className="py-12">
        <Suspense
          fallback={
            <div role="status">
              <span className="sr-only">Loading the check-in</span>
              <Skeleton className="h-40 w-full" />
            </div>
          }
        >
          <StudentCheckIn params={params} />
        </Suspense>
      </main>
    </div>
  );
}
