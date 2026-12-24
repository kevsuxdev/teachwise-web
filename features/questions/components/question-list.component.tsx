import { redirect } from "next/navigation";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { AddQuestionLink } from "@/features/questions/components/add-question-link.component";
import {
  QUESTION_COLUMNS,
  QuestionRow,
} from "@/features/questions/components/question-row.component";
import {
  createQuestionSelects,
  readQuestionFilters,
} from "@/features/questions/services/question-filters.service";
import { getQuestions } from "@/features/questions/services/question.service";
import { QuizTabs } from "@/features/quizzes/components/quiz-tabs.component";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { describeResults } from "@/lib/format-count";
import { parsePageNumber } from "@/lib/page";

const PATH = "/quizzes/questions";

type QuestionListProps = Pick<PageProps<"/quizzes/questions">, "searchParams">;

export async function QuestionList({ searchParams }: QuestionListProps) {
  const params = await searchParams;
  const filters = readQuestionFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, subjects] = await Promise.all([
    getQuestions({ ...filters, page }),
    getSubjects(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect(PATH);
  }

  const summary = describeResults(total, isFiltered, "question");

  return (
    <>
      <QuizTabs summary={summary} />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={PATH}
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
            title="No questions yet"
            text="Write a question once, then use it in as many quizzes as you like."
          >
            <AddQuestionLink />
          </EmptyMessage>
        )}
        {total > 0 && (
          <>
            <ListColumns className={QUESTION_COLUMNS}>
              <span>Question</span>
              <span>Type</span>
              <span>Subject</span>
              <span className="justify-self-end">Points</span>
            </ListColumns>
            <ul className="divide-y divide-border">
              {items.map((question) => (
                <QuestionRow key={question.id} {...question} />
              ))}
            </ul>
          </>
        )}
        <Pagination path={PATH} filters={filters} page={page} total={total} />
      </ListCard>
    </>
  );
}
