import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { LessonPlanEditor } from "@/features/lesson-plans/components/lesson-plan-editor.component";

export const metadata: Metadata = { title: "Lesson plan" };

export default function LessonPlanPage({
  params,
}: PageProps<"/lesson-plans/[lessonPlanId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the lesson plan" />}>
        <LessonPlanEditor params={params} />
      </Suspense>
    </PageMain>
  );
}
