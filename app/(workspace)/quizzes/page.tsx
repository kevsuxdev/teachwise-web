import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { CreateQuizLink } from "@/features/quizzes/components/create-quiz-link.component";
import { QuizList } from "@/features/quizzes/components/quiz-list.component";

export const metadata: Metadata = { title: "Quizzes" };

export default function QuizzesPage({ searchParams }: PageProps<"/quizzes">) {
  return (
    <PageMain>
      <PageHeader title="Quizzes" action={<CreateQuizLink />} />
      <Suspense
        fallback={<ListSkeleton label="Loading your quizzes" hasTabs />}
      >
        <QuizList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
