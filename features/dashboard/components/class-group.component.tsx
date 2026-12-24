import type { ClassesInPeriod } from "@/features/dashboard/services/class-group.service";
import { formatDateRange } from "@/lib/format-date";

export function ClassGroup({ academicPeriod, classes }: ClassesInPeriod) {
  const headingId = `period-${academicPeriod.id}`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-4 border-t border-border py-8 md:grid-cols-[1fr_2fr] md:gap-12"
    >
      <div>
        <h2 id={headingId} className="text-lg font-semibold break-words">
          {academicPeriod.name}
        </h2>
        <p className="mt-1 text-muted">
          {formatDateRange(academicPeriod.startsOn, academicPeriod.endsOn)}
        </p>
      </div>
      <ul className="divide-y divide-border">
        {classes.map(({ id, name, section, scheduleNotes, subject }) => (
          <li
            key={id}
            className="grid gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-2"
          >
            <div className="min-w-0">
              <h3 className="font-medium break-words">{name}</h3>
              {section && <p className="text-muted break-words">{section}</p>}
            </div>
            <div className="min-w-0">
              <p className="break-words">
                {subject.code
                  ? `${subject.name} (${subject.code})`
                  : subject.name}
              </p>
              {scheduleNotes && (
                <p className="text-muted break-words">{scheduleNotes}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
