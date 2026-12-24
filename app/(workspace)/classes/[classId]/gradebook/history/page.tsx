import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { GradeHistory } from "@/features/gradebook/components/grade-history.component";

export const metadata: Metadata = { title: "Grade history" };

export default function GradeHistoryPage({
  params,
  searchParams,
}: PageProps<"/classes/[classId]/gradebook/history">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the grade history" />}>
      <GradeHistory params={params} searchParams={searchParams} />
    </Suspense>
  );
}
