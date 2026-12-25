import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanOverviewSkeleton } from "@/features/subscription/components/plan-overview-skeleton.component";
import { PlanOverview } from "@/features/subscription/components/plan-overview.component";

export const metadata: Metadata = { title: "Your plan" };

export default function PlanPage({ searchParams }: PageProps<"/account/plan">) {
  return (
    <Suspense fallback={<PlanOverviewSkeleton />}>
      <PlanOverview searchParams={searchParams} />
    </Suspense>
  );
}
