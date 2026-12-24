import { redirect } from "next/navigation";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Pagination } from "@/components/shared/pagination.component";
import { RecordChooser } from "@/components/shared/record-chooser.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import {
  createQuestionSelects,
  readQuestionFilters,
} from "@/features/questions/services/question-filters.service";
import { describeQuestion } from "@/features/questions/services/question-text.service";
import { getQuestions } from "@/features/questions/services/question.service";
import { addChosenQuestions } from "@/features/quizzes/actions/quiz-question.action";
import { RandomPicker } from "@/features/quizzes/components/random-picker.component";
import { describeQuiz } from "@/features/quizzes/services/quiz-text.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { describeResults } from "@/lib/format-count";
import { getPlainText } from "@/lib/markdown";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";

type QuestionPickerProps = PageProps<"/quizzes/[quizId]/add">;

export async function QuestionPicker({
  params,
  searchParams,
}: QuestionPickerProps) {
  const quizId = requireRecordId((await params).quizId);
  const query = await searchParams;
  const filters = readQuestionFilters(query);
  const page = parsePageNumber(query.page);
  const path = `/quizzes/${quizId}/add`;
  const isFiltered = Object.values(filters).some(Boolean);
  const [quiz, subjects, { items, total }] = await Promise.all([
    getQuiz(quizId),
    getSubjects(),
    getQuestions({ ...filters, exceptQuizId: quizId, page }),
  ]);

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  const summary = describeResults(total, isFiltered, "question");

  return (
    <>
      <PageHeader
        title={`Add questions to ${quiz.title}`}
        description={describeQuiz(quiz)}
        action={
          <ButtonLink href={`/quizzes/${quizId}`} variant="secondary">
            Back to the quiz
          </ButtonLink>
        }
      />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={path}
              label="Question bank"
              searchLabel="Search by question or topic"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={createQuestionSelects(subjects.items)}
            />
          )
        }
      >
        {total === 0 && isFiltered && <NoMatches title="No questions match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<QuizIcon />}
            title="No more questions to add"
            text="Every question in your bank is already in this quiz."
          >
            <ButtonLink href={`/quizzes/questions/new?quizId=${quizId}`}>
              Write a question
            </ButtonLink>
          </EmptyMessage>
        )}
        {total > 0 && (
          <RandomPicker quizId={quizId} filters={filters} total={total} />
        )}
        <RecordChooser
          name="questionId"
          noun="question"
          submitLabel="Add to the quiz"
          records={items.map((question) => ({
            id: question.id,
            title: getPlainText(question.prompt),
            details: [
              describeQuestion(question),
              question.subject?.name,
              question.topic,
            ]
              .filter(Boolean)
              .join(", "),
          }))}
          action={addChosenQuestions.bind(null, quizId)}
        />
        <Pagination path={path} filters={filters} page={page} total={total} />
      </ListCard>
    </>
  );
}
