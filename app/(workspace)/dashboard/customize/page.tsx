import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { Card } from "@/components/ui/card.component";
import { LayoutEditor } from "@/features/dashboard/components/layout-editor.component";

export const metadata: Metadata = { title: "Customize your dashboard" };

export default function CustomizeDashboardPage() {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/dashboard", label: "Dashboard" }}
        title="Customize your dashboard"
        description="Choose which sections to show and in what order."
      />
      <div>
        <Suspense fallback={<CardSkeleton label="Loading your sections" />}>
          <Card>
            <LayoutEditor />
          </Card>
        </Suspense>
      </div>
    </PageMain>
  );
}
