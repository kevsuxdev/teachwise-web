import {
  countDaysUntil,
  formatMonthDay,
  formatWeekDay,
} from "@/lib/format-date";

const NEARBY_LABELS = ["Today", "Tomorrow"];

type DateBlockProps = { date: string; today: string; isDone?: boolean };

export function DateBlock({ date, today, isDone = false }: DateBlockProps) {
  const daysAway = countDaysUntil(date, today);
  const isLate = daysAway < 0 && !isDone;
  const nearbyLabel = isLate ? "Overdue" : NEARBY_LABELS[daysAway];
  const tone = isDone
    ? "text-muted"
    : isLate
      ? "text-danger"
      : nearbyLabel
        ? "text-warning"
        : "";

  return (
    <p
      className={`col-span-full flex gap-1.5 @md:col-span-1 @md:block @md:self-start ${tone}`}
    >
      <span className="font-semibold @md:block @md:leading-6">
        {nearbyLabel ?? formatMonthDay(date)}
      </span>
      <span className={isLate ? "" : "text-muted"}>
        {nearbyLabel ? formatMonthDay(date) : formatWeekDay(date, "short")}
      </span>
    </p>
  );
}
