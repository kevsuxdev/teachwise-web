import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { LessonPlanList } from "@/features/lesson-plans/components/lesson-plan-list.component";

export const metadata: Metadata = { title: "Lesson plans" };

export default function LessonPlansPage({
  searchParams,
}: PageProps<"/lesson-plans">) {
  return (
    <PageMain>
      <PageHeader
        title="Lesson plans"
        action={
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/lesson-plans/templates" variant="secondary">
              Templates
            </ButtonLink>
            <ButtonLink href="/lesson-plans/new">Plan a lesson</ButtonLink>
          </div>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading your lesson plans" />}>
        <LessonPlanList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
