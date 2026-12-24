import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ClassDetails } from "@/features/classes/components/class-details.component";

export const metadata: Metadata = { title: "Class" };

export default function ClassPage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the class" />}>
        <ClassDetails params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
