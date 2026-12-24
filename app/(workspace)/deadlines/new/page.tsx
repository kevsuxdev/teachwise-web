import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewDeadline } from "@/features/deadlines/components/new-deadline.component";

export const metadata: Metadata = { title: "Add a deadline" };

export default function NewDeadlinePage({
  searchParams,
}: PageProps<"/deadlines/new">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/calendar", label: "Calendar" }}
        title="Add a deadline"
      />
      <Suspense fallback={<CardSkeleton label="Loading the deadline form" />}>
        <NewDeadline searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
