import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { AssessmentDetails } from "@/features/assessments/components/assessment-details.component";

export const metadata: Metadata = { title: "Assessment" };

export default function AssessmentPage({
  params,
  searchParams,
}: PageProps<"/assessments/[assessmentId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the assessment" />}>
        <AssessmentDetails params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
