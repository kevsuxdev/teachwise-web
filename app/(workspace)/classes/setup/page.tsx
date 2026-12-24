import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { AcademicPeriodList } from "@/features/academic-periods/components/academic-period-list.component";
import { SubjectList } from "@/features/subjects/components/subject-list.component";

export const metadata: Metadata = { title: "Subjects and periods" };

export default function ClassSetupPage() {
  return (
    <PageMain>
      <PageHeader
        title="Subjects and periods"
        description="Your classes are organized by these."
        action={
          <ButtonLink href="/classes" variant="secondary">
            Back to classes
          </ButtonLink>
        }
      />
      <div className="grid items-start gap-6 2xl:grid-cols-2">
        <Suspense fallback={<CardSkeleton label="Loading your subjects" />}>
          <SubjectList />
        </Suspense>
        <Suspense fallback={<CardSkeleton label="Loading your periods" />}>
          <AcademicPeriodList />
        </Suspense>
      </div>
    </PageMain>
  );
}
