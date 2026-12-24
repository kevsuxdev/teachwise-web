import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { AssessmentFilePicker } from "@/features/assessments/components/assessment-file-picker.component";

export const metadata: Metadata = { title: "Attach files" };

export default function AssessmentFilesPage({
  params,
  searchParams,
}: PageProps<"/assessments/[assessmentId]/files">) {
  return (
    <PageMain>
      <Suspense fallback={<ListSkeleton label="Loading your files" />}>
        <AssessmentFilePicker params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
