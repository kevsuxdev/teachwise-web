import { AssessmentRow } from "@/features/assessments/components/assessment-row.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { ViewAllLink } from "@/features/dashboard/components/view-all-link.component";
import { WidgetCard } from "@/features/dashboard/components/widget-card.component";
import { getUpcoming } from "@/features/dashboard/services/upcoming.service";
import { DeadlineRow } from "@/features/deadlines/components/deadline-row.component";
import { formatNearbyDate } from "@/lib/format-date";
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
            dateLabel={formatNearbyDate(date, today)}
            classLabel={record.class ? getClassLabel(record.class) : undefined}
            isOverdue={date < today}
          />
        ) : (
          <AssessmentRow
            key={record.id}
            id={record.id}
            title={record.title}
            details={`${formatNearbyDate(date, today)}, ${getClassLabel(record.class)}`}
          />
        ),
      )}
    </WidgetCard>
  );
}
