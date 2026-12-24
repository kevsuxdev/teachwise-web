import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewLessonPlan } from "@/features/lesson-plans/components/new-lesson-plan.component";

export const metadata: Metadata = { title: "Plan a lesson" };

export default function NewLessonPlanPage({
  searchParams,
}: PageProps<"/lesson-plans/new">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/lesson-plans", label: "Lesson plans" }}
        title="Plan a lesson"
      />
      <Suspense
        fallback={<CardSkeleton label="Loading the lesson plan form" />}
      >
        <NewLessonPlan searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
