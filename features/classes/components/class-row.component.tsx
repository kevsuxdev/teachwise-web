import Link from "next/link";
import { ClockIcon } from "@/components/icons/clock.icon";
import { Badge } from "@/components/ui/badge.component";
import type { Class } from "@/features/classes/types/class.type";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";

type ClassRowProps = Pick<
  Class,
  "name" | "section" | "scheduleNotes" | "subject"
> & { href?: string; toneClassName?: string; isArchived?: boolean };

export function ClassRow({
  href,
  name,
  section,
  scheduleNotes,
  subject,
  toneClassName,
  isArchived = false,
}: ClassRowProps) {
  return (
    <li
      className={`relative flex gap-4 px-5 py-4 transition-colors sm:px-6 ${href ? "hover:bg-surface/60" : ""}`}
    >
      <SubjectTile name={subject.name} toneClassName={toneClassName} />
      <div className="grid min-w-0 flex-1 items-center gap-x-6 gap-y-1.5 text-sm @md:grid-cols-[2fr_3fr] @2xl:grid-cols-[1fr_2fr]">
        <div className="min-w-0">
          <h3 className="text-base font-medium break-words">
            {href ? (
              <Link href={href} className="after:absolute after:inset-0">
                {name}
              </Link>
            ) : (
              name
            )}
          </h3>
          {section && <p className="break-words text-muted">{section}</p>}
          {isArchived && (
            <p className="mt-1.5">
              <Badge tone="neutral">Archived</Badge>
            </p>
          )}
        </div>
        <div className="grid min-w-0 items-center gap-x-6 gap-y-1.5 @2xl:grid-cols-[2fr_3fr]">
          <p className="min-w-0 break-words">
            {subject.code ? `${subject.name} (${subject.code})` : subject.name}
          </p>
          {scheduleNotes && (
            <p className="flex min-w-0 gap-2 text-muted">
              <ClockIcon className="mt-0.5 size-4 shrink-0" />
              <span className="min-w-0 break-words">{scheduleNotes}</span>
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
