import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { ButtonLink } from "@/components/ui/button-link.component";
import {
  formatMonth,
  shiftMonth,
} from "@/features/calendar/services/calendar-month.service";
import { createFilteredPath } from "@/lib/list-filters";

type MonthNavProps = {
  month: string;
  filters: Record<string, string | undefined>;
};

export function MonthNav({ month, filters }: MonthNavProps) {
  const previous = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);

  return (
    <nav aria-label="Month" className="flex gap-2">
      <ButtonLink
        href={createFilteredPath("/calendar", { ...filters, month: previous })}
        variant="secondary"
        scroll={false}
        aria-label={formatMonth(previous)}
      >
        <ChevronDownIcon className="size-5 rotate-90" />
      </ButtonLink>
      <ButtonLink
        href={createFilteredPath("/calendar", { ...filters, month: undefined })}
        variant="secondary"
        scroll={false}
      >
        Today
      </ButtonLink>
      <ButtonLink
        href={createFilteredPath("/calendar", { ...filters, month: next })}
        variant="secondary"
        scroll={false}
        aria-label={formatMonth(next)}
      >
        <ChevronDownIcon className="size-5 -rotate-90" />
      </ButtonLink>
    </nav>
  );
}
