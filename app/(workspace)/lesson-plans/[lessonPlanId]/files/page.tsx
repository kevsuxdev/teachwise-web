import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { LessonFilePicker } from "@/features/lesson-plans/components/lesson-file-picker.component";

export const metadata: Metadata = { title: "Attach files" };

export default function LessonFilesPage({
  params,
  searchParams,
}: PageProps<"/lesson-plans/[lessonPlanId]/files">) {
  return (
    <PageMain>
      <Suspense fallback={<ListSkeleton label="Loading your files" />}>
        <LessonFilePicker params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
