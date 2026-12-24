import { redirect } from "next/navigation";
import { ClockIcon } from "@/components/icons/clock.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { Pagination } from "@/components/shared/pagination.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import {
  GRADE_CHANGE_COLUMNS,
  GradeChangeItem,
} from "@/features/gradebook/components/grade-change-item.component";
import { getGradeChanges } from "@/features/gradebook/services/gradebook.service";
import { getListedName } from "@/features/students/services/student-name.service";
import { getStudent } from "@/features/students/services/student.service";
import { parsePageNumber } from "@/lib/page";
import { findRecordId, requireRecordId } from "@/lib/record-id";
import { getTimeZone } from "@/lib/today";

type GradeHistoryProps = PageProps<"/classes/[classId]/gradebook/history">;

export async function GradeHistory({
  params,
  searchParams,
}: GradeHistoryProps) {
  const classId = requireRecordId((await params).classId);
  const query = await searchParams;
  const studentId = findRecordId(query.studentId);
  const page = parsePageNumber(query.page);
  const path = `/classes/${classId}/gradebook/history`;
  const [{ items, total }, student, timeZone] = await Promise.all([
    getGradeChanges(classId, { studentId, page }),
    studentId ? getStudent(classId, studentId) : undefined,
    getTimeZone(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  return (
    <ListCard>
      <CardHeader
        title={
          student
            ? `Grade history of ${getListedName(student)}`
            : "Grade history"
        }
      >
        {student ? (
          <TextLink href={path} className="text-sm">
            Show the whole class
          </TextLink>
        ) : (
          <TextLink href={`/classes/${classId}/gradebook`} className="text-sm">
            Back to gradebook
          </TextLink>
        )}
      </CardHeader>
      {total === 0 ? (
        <EmptyMessage
          icon={<ClockIcon />}
          title="No changes yet"
          text="Every change to a score, an assessment or the grading setup is kept here."
        />
      ) : (
        <>
          <ListColumns className={GRADE_CHANGE_COLUMNS}>
            <span>Changed</span>
            <span>Details</span>
            <span className="text-right">When</span>
          </ListColumns>
          <ul className="divide-y divide-border">
            {items.map((change) => (
              <GradeChangeItem
                key={change.id}
                {...change}
                timeZone={timeZone}
              />
            ))}
          </ul>
        </>
      )}
      <Pagination
        path={path}
        filters={{ studentId }}
        page={page}
        total={total}
      />
    </ListCard>
  );
}
