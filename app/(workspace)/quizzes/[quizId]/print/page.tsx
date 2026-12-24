import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { QuizSheet } from "@/features/quizzes/components/quiz-sheet.component";

export const metadata: Metadata = { title: "Quiz" };

export default function PrintQuizPage({
  params,
  searchParams,
}: PageProps<"/quizzes/[quizId]/print">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the quiz" />}>
        <QuizSheet params={params} searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
