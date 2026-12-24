import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/shared/list-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { AddQuestionLink } from "@/features/questions/components/add-question-link.component";
import { QuestionList } from "@/features/questions/components/question-list.component";

export const metadata: Metadata = { title: "Question bank" };

export default function QuestionBankPage({
  searchParams,
}: PageProps<"/quizzes/questions">) {
  return (
    <PageMain>
      <PageHeader title="Quizzes" action={<AddQuestionLink />} />
      <Suspense
        fallback={<ListSkeleton label="Loading your questions" hasTabs />}
      >
        <QuestionList searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
