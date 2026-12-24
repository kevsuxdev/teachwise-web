import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ResourceDetails } from "@/features/resources/components/resource-details.component";

export const metadata: Metadata = { title: "File" };

export default function ResourcePage({
  params,
}: PageProps<"/resources/[resourceId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the file" />}>
        <ResourceDetails params={params} />
      </Suspense>
    </PageMain>
  );
}
