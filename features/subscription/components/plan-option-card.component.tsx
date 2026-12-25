import { Badge } from "@/components/ui/badge.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanOptionCardProps = {
  option: PlanOption;
  saving: number;
  isSelected: boolean;
  onSelect: () => void;
};

export function PlanOptionCard({
  option,
  saving,
  isSelected,
  onSelect,
}: PlanOptionCardProps) {
  const { id, name, amountCentavos, period, isCurrent } = option;

  return (
    <label className="flex cursor-pointer flex-col rounded-2xl border border-field-border bg-card p-5 transition-colors hover:border-foreground has-checked:border-link has-checked:bg-surface has-checked:ring-1 has-checked:ring-link has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-link sm:p-6">
      <span className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
        <input
          type="radio"
          name="plan"
          value={id}
          checked={isSelected}
          onChange={onSelect}
          className="size-4.5 shrink-0 focus-visible:outline-none"
        />
        <span className="font-medium">{name}</span>
        {isCurrent && <Badge>Current plan</Badge>}
      </span>
      <span className="mt-4">
        <span className="text-3xl font-semibold tracking-tight">
          {formatPrice(amountCentavos)}
        </span>{" "}
        <span className="text-muted">for 1 {period}</span>
      </span>
      <span className="mt-1 text-sm text-pretty text-muted">
        {saving > 0
          ? `${formatPrice(saving)} less than 12 monthly payments`
          : "Pay one month at a time"}
      </span>
    </label>
  );
}
