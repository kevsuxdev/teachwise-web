import { Reveal } from "@/features/marketing/components/reveal.component";
import { PlanStep } from "@/features/subscription/components/plan-step.component";
import { TRIAL_DAYS } from "@/features/subscription/services/public-plans.service";

export function TrialTimeline() {
  return (
    <Reveal>
      <ol className="*:transition-[opacity,translate] *:duration-600 *:ease-arrive *:nth-2:delay-200 *:nth-3:delay-400 waiting:*:-translate-y-3 waiting:*:opacity-0 waiting:*:transition-none">
        <PlanStep isMain>
          <h3 className="font-medium">Day 1</h3>
          <p className="mt-0.5 text-pretty text-muted">
            You create an account. Everything is open, and we don’t ask for a
            card.
          </p>
        </PlanStep>
        <PlanStep>
          <h3 className="font-medium">Day {TRIAL_DAYS}</h3>
          <p className="mt-0.5 text-pretty text-muted">
            The trial ends. If you choose a plan before then, your free days
            still count.
          </p>
        </PlanStep>
        <PlanStep isLast>
          <h3 className="font-medium">If you don’t choose a plan</h3>
          <p className="mt-0.5 text-pretty text-muted">
            Nothing is charged. You can still open and download your records,
            but you can’t add or change anything.
          </p>
        </PlanStep>
      </ol>
    </Reveal>
  );
}
