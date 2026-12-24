import Link from "next/link";
import { Badge } from "@/components/ui/badge.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import type { Class } from "@/features/classes/types/class.type";

export const CLASS_COLUMNS =
  "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)_5.5rem_6.5rem] @3xl:gap-x-6";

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

  return (
    <li
      className={`relative grid items-center gap-x-4 gap-y-1 px-5 py-4 text-sm transition-colors hover:bg-surface/60 sm:px-6 @lg:grid-cols-[minmax(0,1fr)_auto] @3xl:py-3 ${CLASS_COLUMNS}`}
    >
      <div className="flex min-w-0 items-center gap-4">
        <SubjectTile name={subject.name} toneClassName={toneClassName} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="min-w-0 text-base font-medium break-words">
              <Link
                href={path}
                className="after:absolute after:inset-0 focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-link"
              >
                {name}
              </Link>
            </h3>
            {archivedAt && <Badge tone="neutral">Archived</Badge>}
          </div>
          {section && <p className="break-words text-muted">{section}</p>}
        </div>
      </div>
      <p className="min-w-0 pl-14 break-words text-muted @3xl:pl-0">
        <span className="sr-only">Subject: </span>
        <span className="@3xl:text-foreground">{subject.name}</span>{" "}
        {subject.code && <span className="@3xl:block">{subject.code}</span>}
      </p>
      <p className="min-w-0 pl-14 break-words text-muted empty:hidden @3xl:pl-0 @3xl:empty:block">
        {scheduleNotes && (
          <>
            <span className="sr-only">Schedule: </span>
            {scheduleNotes}
          </>
        )}
      </p>
      <div className="-mb-2 flex gap-1 pl-11 @lg:col-start-2 @lg:row-span-3 @lg:row-start-1 @lg:mb-0 @3xl:contents">
        <ButtonLink
          href={`${path}/students`}
          variant="quiet"
          className="relative tabular-nums @3xl:justify-self-end"
        >
          <span>
            {studentCount}
            <span className="@3xl:sr-only">
              {studentCount === 1 ? " student" : " students"}
            </span>
            <span className="sr-only"> in {name}</span>
          </span>
        </ButtonLink>
        <ButtonLink
          href={`${path}/gradebook`}
          variant="quiet"
          className="relative @lg:-mr-3 @3xl:justify-self-end"
        >
          <span>
            Gradebook<span className="sr-only"> of {name}</span>
          </span>
        </ButtonLink>
      </div>
    </li>
  );
}
