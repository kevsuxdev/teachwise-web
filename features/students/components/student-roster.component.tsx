import { redirect } from "next/navigation";
import { AccountIcon } from "@/components/icons/account.icon";
import { DownloadIcon } from "@/components/icons/download.icon";
import { UploadIcon } from "@/components/icons/upload.icon";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RemovedStudents } from "@/features/students/components/removed-students.component";
import { StudentForm } from "@/features/students/components/student-form.component";
import { StudentList } from "@/features/students/components/student-list.component";
import { getStudents } from "@/features/students/services/student.service";
import { describeResults } from "@/lib/format-count";
import { readTextFilter } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";

type StudentRosterProps = PageProps<"/classes/[classId]/students">;

export async function StudentRoster({
  params,
  searchParams,
}: StudentRosterProps) {
  const classId = requireRecordId((await params).classId);
  const query = await searchParams;
  const search = readTextFilter(query.search);
  const page = parsePageNumber(query.page);
  const path = `/classes/${classId}/students`;
  const { items, total } = await getStudents(classId, { search, page });

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  const isFiltered = Boolean(search);
  const summary = describeResults(total, isFiltered, "student");

  return (
    <>
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={path}
              label="Students"
              searchLabel="Search by name or number"
              filters={{ search }}
              isFiltered={isFiltered}
              summary={summary}
            />
          )
        }
      >
        <CardHeader title={summary}>
          <div className="flex flex-wrap gap-3">
            {total > 0 && (
              <a
                href={`${path}/export`}
                className={getButtonClassName("quiet")}
              >
                <DownloadIcon className="size-5 shrink-0" />
                Download CSV
              </a>
            )}
            <ButtonLink href={`${path}/import`} variant="secondary">
              <UploadIcon className="size-5 shrink-0" />
              Import a class list
            </ButtonLink>
          </div>
        </CardHeader>
        <FreshOnVisit>
          <StudentForm
            classId={classId}
            hasStudents={total > 0 || isFiltered}
          />
        </FreshOnVisit>
        {total === 0 && isFiltered && <NoMatches title="No students match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<AccountIcon />}
            title="No students yet"
            text="Add them one by one, or import your class list from an Excel or CSV file."
          />
        )}
        {total > 0 && <StudentList classId={classId} students={items} />}
        <Pagination
          path={path}
          filters={{ search }}
          page={page}
          total={total}
        />
      </ListCard>
      <RemovedStudents classId={classId} />
    </>
  );
}
