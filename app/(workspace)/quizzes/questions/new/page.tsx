import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { NewQuestion } from "@/features/questions/components/new-question.component";

export const metadata: Metadata = { title: "Write a question" };

export default function NewQuestionPage({
  searchParams,
}: PageProps<"/quizzes/questions/new">) {
  return (
    <PageMain>
      <PageHeader
        back={{ href: "/quizzes/questions", label: "Question bank" }}
        title="Write a question"
      />
      <Suspense fallback={<CardSkeleton label="Loading the question form" />}>
        <NewQuestion searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
