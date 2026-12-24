import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewAssessment } from "@/features/assessments/components/new-assessment.component";

export const metadata: Metadata = { title: "Add an assessment" };

export default function NewAssessmentPage({
  searchParams,
}: PageProps<"/assessments/new">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/classes", label: "Classes" }}
        title="Add an assessment"
      />
      <Suspense fallback={<CardSkeleton label="Loading the assessment form" />}>
        <NewAssessment searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
