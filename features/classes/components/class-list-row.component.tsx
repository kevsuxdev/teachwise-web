import { ListRow } from "@/components/shared/list-row.component";
import { Badge } from "@/components/ui/badge.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { RowLink } from "@/components/ui/row-link.component";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import type { Class } from "@/features/classes/types/class.type";
import { formatCount } from "@/lib/format-count";

export const CLASS_COLUMNS =
  "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_5rem_13.5rem]";

type ClassListRowProps = Class & { toneClassName?: string };

export function ClassListRow({
  id,
  name,
  section,
  subject,
  scheduleNotes,
  studentCount,
  archivedAt,
  toneClassName,
}: ClassListRowProps) {
  const path = `/classes/${id}`;
  const subjectName = subject.name === name ? null : subject.name;

  return (
    <ListRow className={`@lg:grid-cols-[minmax(0,1fr)_auto] ${CLASS_COLUMNS}`}>
      <div className="flex min-w-0 items-center gap-4">
        <SubjectTile name={subject.name} toneClassName={toneClassName} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="min-w-0 text-base font-medium break-words">
              <RowLink href={path}>{name}</RowLink>
            </h3>
            {archivedAt && <Badge tone="neutral">Archived</Badge>}
          </div>
          <p className="break-words text-muted">
            {section && (
              <span className="font-medium text-foreground">{section}</span>
            )}
            {(subjectName || subject.code) && (
              <>
                {section && ", "}
                <span className="sr-only">Subject: </span>
                {[subjectName, subject.code].filter(Boolean).join(", ")}
              </>
            )}
            <span className="@3xl:hidden">
              {(section || subjectName || subject.code) && ", "}
              {formatCount(studentCount, "student")}
            </span>
          </p>
        </div>
      </div>
      <p className="min-w-0 pl-14 break-words text-muted empty:hidden @3xl:pl-0 @3xl:empty:block">
        {scheduleNotes && (
          <>
            <span className="sr-only">Schedule: </span>
            {scheduleNotes}
          </>
        )}
      </p>
      <ButtonLink
        href={`${path}/students`}
        variant="quiet"
        className="relative justify-self-end tabular-nums @max-3xl:hidden"
      >
        <span>
          {studentCount}
          <span className="sr-only">
            {studentCount === 1 ? " student" : " students"} in {name}
          </span>
        </span>
      </ButtonLink>
      <div className="-mb-2 flex gap-x-1 pl-11 @lg:col-start-2 @lg:row-span-2 @lg:row-start-1 @lg:-mr-3 @lg:mb-0 @lg:pl-0 @3xl:col-start-auto @3xl:row-span-1 @3xl:row-start-auto @3xl:justify-self-end">
        <ButtonLink
          href={`${path}/attendance`}
          variant="quiet"
          className="relative"
        >
          <span>
            Attendance<span className="sr-only"> of {name}</span>
          </span>
        </ButtonLink>
        <ButtonLink
          href={`${path}/gradebook`}
          variant="quiet"
          className="relative"
        >
          <span>
            Gradebook<span className="sr-only"> of {name}</span>
          </span>
        </ButtonLink>
      </div>
    </ListRow>
  );
}
