import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { LessonPlanList } from "@/features/lesson-plans/components/lesson-plan-list.component";
import { PlanLessonLink } from "@/features/lesson-plans/components/plan-lesson-link.component";

export const metadata: Metadata = { title: "Lesson plans" };

export default function LessonPlansPage({
  searchParams,
}: PageProps<"/lesson-plans">) {
  return (
    <PageMain>
      <PageHeader
        title="Lesson plans"
        action={
          <PageActions>
            <ButtonLink href="/lesson-plans/templates" variant="secondary">
              Templates
            </ButtonLink>
            <PlanLessonLink />
          </PageActions>
        }
      />
      <Suspense
        fallback={<ListSkeleton label="Loading your lesson plans" hasTabs />}
      >
        <LessonPlanList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
