import { PlanStep } from "@/features/subscription/components/plan-step.component";

type PlanCancelDetailsProps = { name: string; endsOn: string };

export function PlanCancelDetails({ name, endsOn }: PlanCancelDetailsProps) {
  return (
    <ol className="whitespace-normal">
      <PlanStep isMain>
        <p className="font-medium">{name}</p>
        <p className="mt-0.5 text-2xl font-semibold tracking-tight">
          Until {endsOn}
        </p>
        <p className="mt-1 text-sm text-muted">Everything works as usual</p>
      </PlanStep>
      <PlanStep isLast>
        <p className="text-muted">After that</p>
        <p className="text-sm font-medium text-pretty text-warning">
          You can’t add or change anything
        </p>
        <p className="mt-1 text-sm text-pretty text-muted">
          You can still open and download your records
        </p>
      </PlanStep>
    </ol>
  );
}
