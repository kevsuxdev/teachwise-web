import Link from "next/link";
import { Reveal } from "@/features/marketing/components/reveal.component";
import { StartLink } from "@/features/marketing/components/start-link.component";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import {
  ANNUAL_PLAN,
  MONTHLY_PLAN,
  TRIAL_DAYS,
} from "@/features/subscription/services/public-plans.service";

const ENTRANCE =
  "transition-[opacity,translate] duration-600 ease-arrive waiting:translate-y-4 waiting:opacity-0 waiting:transition-none";

type ClosingCallProps = { hasPricingLink?: boolean };

export function ClosingCall({ hasPricingLink = true }: ClosingCallProps) {
  return (
    <section className="mt-auto px-3 pb-3">
      <div className="rounded-2xl bg-panel py-14 text-panel-foreground [--link:var(--panel-foreground)] lg:py-20">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
          <div className={ENTRANCE}>
            <h2 className="text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-balance sm:text-4xl lg:text-5xl">
              Try it with your own class, free for {TRIAL_DAYS} days
            </h2>
            <p className="mt-4 max-w-xl text-lg text-balance text-panel-muted">
              After that it’s {formatPrice(MONTHLY_PLAN.amountCentavos)} for a
              month or {formatPrice(ANNUAL_PLAN.amountCentavos)} for a year.
              Nothing renews by itself.
            </p>
          </div>
          <div
            className={`flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3 delay-100 ${ENTRANCE}`}
          >
            <StartLink variant="inverse" size="large" />
            {hasPricingLink && (
              <Link
                href="/pricing"
                className="rounded-sm font-medium underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
              >
                See pricing
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
