import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewDeadline } from "@/features/deadlines/components/new-deadline.component";

export const metadata: Metadata = { title: "Add a deadline" };

export default function NewDeadlinePage() {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/dashboard", label: "Dashboard" }}
        title="Add a deadline"
      />
      <Suspense fallback={<CardSkeleton label="Loading the deadline form" />}>
        <NewDeadline />
      </Suspense>
    </PageMain>
  );
}
