import { DateBlock } from "@/components/shared/date-block.component";
import { AssessmentRow } from "@/features/assessments/components/assessment-row.component";
import { EventSummary } from "@/features/calendar/components/event-summary.component";
import { ClassTag } from "@/features/classes/components/class-tag.component";
import { ViewAllLink } from "@/features/dashboard/components/view-all-link.component";
import { WidgetCard } from "@/features/dashboard/components/widget-card.component";
import { getUpcoming } from "@/features/dashboard/services/upcoming.service";
import { DeadlineRow } from "@/features/deadlines/components/deadline-row.component";
import { getToday } from "@/lib/today";

export async function UpcomingWidget() {
  const today = await getToday();
  const { items, total } = await getUpcoming(today);

  return (
    <WidgetCard
      name="upcoming"
      emptyMessage="Nothing coming up. Assessments and deadlines you add will show here by date."
      shownCount={items.length}
      total={total}
      link={<ViewAllLink href="/calendar" subject="upcoming events" />}
    >
      {items.map(({ type, date, record }) =>
        type === "deadline" ? (
          <DeadlineRow
            key={record.id}
            id={record.id}
            title={record.title}
            dueOn={date}
            today={today}
            classTag={record.class && <ClassTag {...record.class} />}
          />
        ) : (
          <AssessmentRow
            key={record.id}
            id={record.id}
            title={record.title}
            leading={<DateBlock date={date} today={today} />}
            details={
              <EventSummary
                type="assessment"
                classTag={<ClassTag {...record.class} />}
              />
            }
          />
        ),
      )}
    </WidgetCard>
  );
}
