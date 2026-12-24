import { countDaysUntil, formatNearbyDate } from "@/lib/format-date";

type NearbyDateProps = { date: string; today: string };

export function NearbyDate({ date, today }: NearbyDateProps) {
  const daysAway = countDaysUntil(date, today);
  const isSoon = daysAway === 0 || daysAway === 1;

  return (
    <span
      className={`font-medium ${isSoon ? "text-warning" : daysAway > 1 ? "text-foreground" : ""}`}
    >
      {formatNearbyDate(date, today)}
    </span>
  );
}
