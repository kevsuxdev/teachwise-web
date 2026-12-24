import { PageHeader } from "@/components/shared/page-header.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { TabBar } from "@/components/shared/tab-bar.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { TabLink } from "@/components/ui/tab-link.component";
import { AnswerKey } from "@/features/quizzes/components/answer-key.component";
import { StudentCopy } from "@/features/quizzes/components/student-copy.component";
import { VersionLinks } from "@/features/quizzes/components/version-links.component";
import {
  readQuizVersion,
  shuffleQuestions,
} from "@/features/quizzes/services/quiz-version.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { createFilteredPath } from "@/lib/list-filters";
import { requireRecordId } from "@/lib/record-id";

type QuizSheetProps = PageProps<"/quizzes/[quizId]/print">;

export async function QuizSheet({ params, searchParams }: QuizSheetProps) {
  const id = requireRecordId((await params).quizId);
  const query = await searchParams;
  const version = readQuizVersion(query.version);
  const isAnswerKey = query.view === "answers";
  const quiz = await getQuiz(id);
  const questions = version
    ? shuffleQuestions(quiz.questions, id, version)
    : quiz.questions;
  const path = `/quizzes/${id}/print`;
  const details = [quiz.subject?.name, version && `Version ${version}`]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <PageHeader
        title={isAnswerKey ? `${quiz.title}: answer key` : quiz.title}
        description={details}
        action={
          <div className="flex flex-wrap gap-3 print:hidden">
            <PrintButton>Print or save as PDF</PrintButton>
            <ButtonLink href={`/quizzes/${id}`} variant="secondary">
              Back to the quiz
            </ButtonLink>
          </div>
        }
      />
      <TabBar label="Copy">
        <TabLink
          href={createFilteredPath(path, { version })}
          isCurrent={!isAnswerKey}
        >
          Student copy
        </TabLink>
        <TabLink
          href={createFilteredPath(path, { version, view: "answers" })}
          isCurrent={isAnswerKey}
        >
          Answer key
        </TabLink>
      </TabBar>
      <VersionLinks
        path={path}
        view={isAnswerKey ? "answers" : undefined}
        version={version}
      />
      <Card className="max-w-3xl p-5 sm:p-8 print:max-w-none print:border-0 print:p-0">
        {isAnswerKey ? (
          <AnswerKey questions={questions} />
        ) : (
          <StudentCopy quiz={quiz} questions={questions} />
        )}
      </Card>
    </>
  );
}
