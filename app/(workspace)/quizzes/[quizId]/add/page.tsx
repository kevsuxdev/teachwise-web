import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { QuestionPicker } from "@/features/quizzes/components/question-picker.component";

export const metadata: Metadata = { title: "Add questions" };

export default function AddQuestionsPage({
  params,
  searchParams,
}: PageProps<"/quizzes/[quizId]/add">) {
  return (
    <PageMain>
      <Suspense fallback={<ListSkeleton label="Loading your questions" />}>
        <QuestionPicker params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
