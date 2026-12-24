import { redirect } from "next/navigation";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { Pagination } from "@/components/shared/pagination.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { StudentForm } from "@/features/students/components/student-form.component";
import { StudentList } from "@/features/students/components/student-list.component";
import { getStudents } from "@/features/students/services/student.service";
import { formatCount } from "@/lib/format-count";

type StudentRosterProps = { classId: string; page: number };

export async function StudentRoster({ classId, page }: StudentRosterProps) {
  const path = `/classes/${classId}`;
  const { items, total } = await getStudents(classId, page);

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  return (
    <Card>
      <CardHeader title="Students">
        {total > 0 && (
          <p className="text-sm text-muted">{formatCount(total, "student")}</p>
        )}
      </CardHeader>
      <FreshOnVisit>
        <StudentForm classId={classId} />
      </FreshOnVisit>
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No students yet. Add everyone in this class so you can record their
          scores.
        </p>
      ) : (
        <StudentList classId={classId} students={items} />
      )}
      <Pagination path={path} page={page} total={total} />
    </Card>
  );
}
