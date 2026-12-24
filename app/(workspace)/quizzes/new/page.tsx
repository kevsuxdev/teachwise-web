import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewQuiz } from "@/features/quizzes/components/new-quiz.component";

export const metadata: Metadata = { title: "Create a quiz" };

export default function NewQuizPage() {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/quizzes", label: "Quizzes" }}
        title="Create a quiz"
        description="You add the questions in the next step."
      />
      <Suspense fallback={<CardSkeleton label="Loading the quiz form" />}>
        <NewQuiz />
      </Suspense>
    </PageMain>
  );
}
