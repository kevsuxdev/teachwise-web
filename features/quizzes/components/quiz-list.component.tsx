import { redirect } from "next/navigation";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { CreateQuizLink } from "@/features/quizzes/components/create-quiz-link.component";
import {
  QUIZ_COLUMNS,
  QuizRow,
} from "@/features/quizzes/components/quiz-row.component";
import { QuizTabs } from "@/features/quizzes/components/quiz-tabs.component";
import { getQuizzes } from "@/features/quizzes/services/quiz.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { describeResults } from "@/lib/format-count";
import { createOptions, readTextFilter } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";
import { findRecordId } from "@/lib/record-id";
import { getTimeZone } from "@/lib/today";

type QuizListProps = Pick<PageProps<"/quizzes">, "searchParams">;

export async function QuizList({ searchParams }: QuizListProps) {
  const params = await searchParams;
  const filters = {
    search: readTextFilter(params.search),
    subjectId: findRecordId(params.subjectId),
  };
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, subjects, timeZone] = await Promise.all([
    getQuizzes({ ...filters, page }),
    getSubjects(),
    getTimeZone(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect("/quizzes");
  }

  const summary = describeResults(total, isFiltered, "quiz", "quizzes");

  return (
    <>
      <QuizTabs summary={summary} />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path="/quizzes"
              label="Quizzes"
              searchLabel="Search by title"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={[
                {
                  name: "subjectId",
                  label: "Subject",
                  allLabel: "All subjects",
                  options: createOptions(subjects.items),
                },
              ]}
            />
          )
        }
      >
        {total === 0 && isFiltered && <NoMatches title="No quizzes match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<QuizIcon />}
            title="No quizzes yet"
            text="Build a quiz from your questions, then print it with its answer key."
          >
            <CreateQuizLink />
          </EmptyMessage>
        )}
        {total > 0 && (
          <>
            <ListColumns className={QUIZ_COLUMNS}>
              <span>Quiz</span>
              <span>Subject</span>
              <span className="justify-self-end">Questions</span>
              <span className="justify-self-end">Total</span>
              <span className="justify-self-end">Last changed</span>
            </ListColumns>
            <ul className="divide-y divide-border">
              {items.map((quiz) => (
                <QuizRow key={quiz.id} {...quiz} timeZone={timeZone} />
              ))}
            </ul>
          </>
        )}
        <Pagination
          path="/quizzes"
          filters={filters}
          page={page}
          total={total}
        />
      </ListCard>
    </>
  );
}
