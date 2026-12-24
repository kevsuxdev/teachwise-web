import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { QuestionEditor } from "@/features/questions/components/question-editor.component";

export const metadata: Metadata = { title: "Edit question" };

export default function QuestionPage({
  params,
  searchParams,
}: PageProps<"/quizzes/questions/[questionId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the question" />}>
        <QuestionEditor params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
