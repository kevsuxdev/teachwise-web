import type { Metadata } from "next";
import { Suspense } from "react";
import { PageMain } from "@/components/shared/page-main.component";
import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton.component";
import { Dashboard } from "@/features/dashboard/components/dashboard.component";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <PageMain>
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard />
      </Suspense>
    </PageMain>
  );
}
