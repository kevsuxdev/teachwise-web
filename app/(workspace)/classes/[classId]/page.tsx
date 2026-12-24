import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassOverview } from "@/features/classes/components/class-overview.component";

export const metadata: Metadata = { title: "Class" };

export default function ClassPage({ params }: PageProps<"/classes/[classId]">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the class records" />}>
      <ClassOverview params={params} />
    </Suspense>
  );
}
