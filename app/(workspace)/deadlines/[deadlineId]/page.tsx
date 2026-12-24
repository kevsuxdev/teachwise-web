import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { DeadlineEditor } from "@/features/deadlines/components/deadline-editor.component";

export const metadata: Metadata = { title: "Edit deadline" };

export default function DeadlinePage({
  params,
}: PageProps<"/deadlines/[deadlineId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the deadline" />}>
        <DeadlineEditor params={params} />
      </Suspense>
    </PageMain>
  );
}
