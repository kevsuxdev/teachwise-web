import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { Gradebook } from "@/features/gradebook/components/gradebook.component";

export const metadata: Metadata = { title: "Gradebook" };

export default function GradebookPage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]/gradebook">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the grades" />}>
      <Gradebook params={params} searchParams={searchParams} />
    </Suspense>
  );
}
