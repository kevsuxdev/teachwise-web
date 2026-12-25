import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { PlanOverviewSkeleton } from "@/features/subscription/components/plan-overview-skeleton.component";
import { PlanOverview } from "@/features/subscription/components/plan-overview.component";

export const metadata: Metadata = { title: "Your plan" };

export default function PlanPage({ searchParams }: PageProps<"/account/plan">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/account", label: "Your account" }}
        title="Your plan"
      />
      <Suspense fallback={<PlanOverviewSkeleton />}>
        <PlanOverview searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
