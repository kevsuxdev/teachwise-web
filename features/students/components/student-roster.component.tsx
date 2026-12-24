import { redirect } from "next/navigation";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { Pagination } from "@/components/shared/pagination.component";
import { SearchForm } from "@/components/shared/search-form.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RemovedStudents } from "@/features/students/components/removed-students.component";
import { StudentForm } from "@/features/students/components/student-form.component";
import { StudentList } from "@/features/students/components/student-list.component";
import { getStudents } from "@/features/students/services/student.service";
import { formatCount } from "@/lib/format-count";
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

  return (
    <>
      <Card className="max-w-3xl">
        <CardHeader
          title={
            search
              ? `${formatCount(total, "student")} found`
              : formatCount(total, "student")
          }
        >
          <div className="flex flex-wrap gap-3">
            {total > 0 && (
              <a
                href={`${path}/export`}
                className={getButtonClassName("quiet")}
              >
                Download CSV
              </a>
            )}
            <ButtonLink href={`${path}/import`} variant="secondary">
              Import a class list
            </ButtonLink>
          </div>
        </CardHeader>
        <FreshOnVisit>
          <StudentForm classId={classId} />
        </FreshOnVisit>
        {(total > 0 || search) && (
          <SearchForm
            path={path}
            label="Search by name or number"
            search={search}
          />
        )}
        {total === 0 ? (
          <p className="px-5 py-6 text-sm text-muted sm:px-6">
            {search
              ? "No student matches this search."
              : "No students yet. Add them one by one, or import your class list from an Excel or CSV file."}
          </p>
        ) : (
          <StudentList classId={classId} students={items} />
        )}
        <Pagination
          path={path}
          filters={{ search }}
          page={page}
          total={total}
        />
      </Card>
      <RemovedStudents classId={classId} />
    </>
  );
}
