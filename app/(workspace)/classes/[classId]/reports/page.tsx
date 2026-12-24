import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { ClassReport } from "@/features/reports/components/class-report.component";

export const metadata: Metadata = { title: "Class report" };

export default function ReportsPage({
  params,
}: PageProps<"/classes/[classId]/reports">) {
  return (
    <Suspense fallback={<CardSkeleton label="Loading the report" />}>
      <ClassReport params={params} />
    </Suspense>
  );
}
