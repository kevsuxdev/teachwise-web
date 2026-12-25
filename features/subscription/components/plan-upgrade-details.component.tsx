import type { PlanOption } from "@/features/subscription/types/subscription.type";

type PlanUpgradeDetailsProps = {
  option: PlanOption;
  current: PlanOption;
  remainingTime: string;
};

export function PlanUpgradeDetails({
  option,
  current,
  remainingTime,
}: PlanUpgradeDetailsProps) {
  return (
    <ol className="whitespace-normal">
      <li className="flex gap-4">
        <span aria-hidden className="flex flex-col items-center pt-1.5">
          <span className="size-3 rounded-full border-2 border-field-border" />
          <span className="mt-1.5 w-0.5 flex-1 rounded-full bg-border" />
        </span>
        <div className="pb-6">
          <p className="text-muted">{current.name}</p>
          <p className="text-sm font-medium text-warning">
            Ends as soon as you pay
          </p>
        </div>
      </li>
      <li className="flex gap-4">
        <span aria-hidden className="pt-1.5">
          <span className="block size-3 rounded-full bg-primary" />
        </span>
        <div>
          <p className="font-medium">{option.name}</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight">
            Until {option.runsUntil}
          </p>
          <p className="mt-1 text-sm text-pretty text-muted">
            1 {option.period}, plus {remainingTime} left over from{" "}
            {current.name}
          </p>
        </div>
      </li>
    </ol>
  );
}
