import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { LessonPlanSheet } from "@/features/lesson-plans/components/lesson-plan-sheet.component";

export const metadata: Metadata = { title: "Lesson plan" };

export default function PrintLessonPlanPage({
  params,
}: PageProps<"/lesson-plans/[lessonPlanId]/print">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the lesson plan" />}>
        <LessonPlanSheet params={params} />
      </Suspense>
    </PageMain>
  );
}
