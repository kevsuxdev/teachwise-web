import { PageHeader } from "@/components/shared/page-header.component";
import { SheetActions } from "@/components/shared/sheet-actions.component";
import { TabBar } from "@/components/shared/tab-bar.component";
import { TabLink } from "@/components/ui/tab-link.component";
import { DocumentSheet } from "@/features/document-header/components/document-sheet.component";
import { PrintedFooter } from "@/features/document-header/components/printed-footer.component";
import { PrintedHeader } from "@/features/document-header/components/printed-header.component";
import { AnswerKey } from "@/features/quizzes/components/answer-key.component";
import { StudentCopy } from "@/features/quizzes/components/student-copy.component";
import { VersionLinks } from "@/features/quizzes/components/version-links.component";
import { createQuizSheet } from "@/features/quizzes/services/quiz-sheet.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { createFilteredPath } from "@/lib/list-filters";
import { requireRecordId } from "@/lib/record-id";

type QuizSheetProps = PageProps<"/quizzes/[quizId]/print">;

export async function QuizSheet({ params, searchParams }: QuizSheetProps) {
  const id = requireRecordId((await params).quizId);
  const { version: versionName, view: viewName } = await searchParams;
  const { title, details, quiz, questions, version, isAnswerKey } =
    createQuizSheet(await getQuiz(id), {
      version: versionName,
      view: viewName,
    });
  const path = `/quizzes/${id}/print`;
  const view = isAnswerKey ? "answers" : undefined;

  return (
    <>
      <PrintedHeader />
      <PageHeader
        title={title}
        description={details}
        action={
          <SheetActions
            wordPath={createFilteredPath(`/quizzes/${id}/export`, {
              version,
              view,
            })}
            backPath={`/quizzes/${id}`}
            backLabel="Back to the quiz"
          />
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
      <VersionLinks path={path} view={view} version={version} />
      <DocumentSheet>
        {isAnswerKey ? (
          <AnswerKey questions={questions} />
        ) : (
          <StudentCopy quiz={quiz} questions={questions} />
        )}
      </DocumentSheet>
      <PrintedFooter />
    </>
  );
}
