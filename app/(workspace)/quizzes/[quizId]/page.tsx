import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageMain } from "@/components/shared/page-main.component";
import { QuizDetails } from "@/features/quizzes/components/quiz-details.component";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage({ params }: PageProps<"/quizzes/[quizId]">) {
  return (
    <PageMain>
      <Suspense fallback={<CardSkeleton label="Loading the quiz" />}>
        <QuizDetails params={params} />
      </Suspense>
    </PageMain>
  );
}
