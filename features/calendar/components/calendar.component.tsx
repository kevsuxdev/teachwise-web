import { CalendarIcon } from "@/components/icons/calendar.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { EventIcon } from "@/features/calendar/components/event-icon.component";
import { MonthAgenda } from "@/features/calendar/components/month-agenda.component";
import { MonthGrid } from "@/features/calendar/components/month-grid.component";
import { MonthNav } from "@/features/calendar/components/month-nav.component";
import {
  createMonthWeeks,
  formatMonth,
  getMonth,
  readMonth,
} from "@/features/calendar/services/calendar-month.service";
import { getCalendarEvents } from "@/features/calendar/services/calendar.service";
import {
  EVENT_LABELS,
  type CalendarEventType,
} from "@/features/calendar/types/calendar-event.type";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getPreferences } from "@/features/preferences/services/preferences.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { formatCount } from "@/lib/format-count";
import { createOptions } from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

type CalendarProps = Pick<PageProps<"/calendar">, "searchParams">;

export async function Calendar({ searchParams }: CalendarProps) {
  const [params, today, { weekStartsOn }, classes, subjects] =
    await Promise.all([
      searchParams,
      getToday(),
      getPreferences(),
      getClasses(),
      getSubjects(),
    ]);
  const chosenMonth = readMonth(params.month);
  const month = chosenMonth ?? getMonth(today);
  const subjectId = findRecordId(params.subjectId);
  const classId = findRecordId(params.classId);
  const filters = { month: chosenMonth, subjectId, classId };
  const weeks = createMonthWeeks(month, weekStartsOn);
  const events = await getCalendarEvents({
    from: weeks[0][0],
    to: weeks.at(-1)?.at(-1) ?? weeks[0][0],
    subjectId,
    classId,
  });
  const eventsByDate = Map.groupBy(events, ({ date }) => date);
  const monthDays = [...eventsByDate].filter(
    ([date]) => getMonth(date) === month,
  );
  const eventCount = monthDays.reduce(
    (count, [, dayEvents]) => count + dayEvents.length,
    0,
  );
  const summary = formatCount(eventCount, "event");

  return (
    <ListCard
      toolbar={
        <>
          <CardHeader title={formatMonth(month)}>
            <div className="flex items-center gap-4">
              <p className="text-sm text-muted tabular-nums">{summary}</p>
              <MonthNav month={month} filters={filters} />
            </div>
          </CardHeader>
          <ListFilters
            path="/calendar"
            label="Calendar"
            filters={filters}
            isFiltered={Boolean(subjectId ?? classId)}
            summary={`${summary} in ${formatMonth(month)}`}
            selects={[
              {
                name: "subjectId",
                label: "Subject",
                allLabel: "All subjects",
                options: createOptions(subjects.items),
              },
              {
                name: "classId",
                label: "Class",
                allLabel: "All classes",
                options: classes.items.map((option) => ({
                  value: option.id,
                  label: getClassLabel(option),
                })),
              },
            ]}
          />
        </>
      }
    >
      <MonthGrid
        month={month}
        weeks={weeks}
        eventsByDate={eventsByDate}
        today={today}
      />
      <MonthAgenda days={monthDays} today={today} />
      {eventCount === 0 && (
        <div className="@3xl:hidden">
          <EmptyMessage
            icon={<CalendarIcon />}
            title={`Nothing in ${formatMonth(month)}`}
            text="Assessments, lessons and deadlines show here on their date."
          />
        </div>
      )}
      <ul className="hidden flex-wrap gap-x-6 gap-y-2 border-t border-border px-5 py-3 text-sm text-muted sm:px-6 @3xl:flex">
        {Object.entries(EVENT_LABELS).map(([type, label]) => (
          <li key={type} className="flex items-center gap-2">
            <EventIcon type={type as CalendarEventType} />
            {label}
          </li>
        ))}
      </ul>
    </ListCard>
  );
}
