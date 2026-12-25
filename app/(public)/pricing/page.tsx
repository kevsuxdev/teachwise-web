import type { Metadata } from "next";
import { ClosingCall } from "@/features/marketing/components/closing-call.component";
import { FactList } from "@/features/marketing/components/fact-list.component";
import { PageIntro } from "@/features/marketing/components/page-intro.component";
import { PlanPrices } from "@/features/marketing/components/plan-prices.component";
import { QuestionList } from "@/features/marketing/components/question-list.component";
import { TrialTimeline } from "@/features/marketing/components/trial-timeline.component";
import { PAYMENT_QUESTIONS } from "@/features/marketing/services/questions.service";
import { formatPrice } from "@/features/subscription/services/plan-price.service";
import {
  ANNUAL_PLAN,
  MONTHLY_PLAN,
  TRIAL_DAYS,
} from "@/features/subscription/services/public-plans.service";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Free for ${TRIAL_DAYS} days, then ${formatPrice(MONTHLY_PLAN.amountCentavos)} for a month or ${formatPrice(ANNUAL_PLAN.amountCentavos)} for a year. Both plans include everything.`,
  alternates: { canonical: "/pricing" },
};

const INCLUDED = [
  "All your classes and students",
  "Gradebook with your own weights",
  "QR and manual attendance",
  "Lesson plans and templates",
  "Quizzes and question bank",
  "Answer keys and versions A to D",
  "Calendar and email reminders",
  "Class and student reports",
  "500 MB for your files",
  "Excel, CSV, Word and PDF",
  "Your school’s header and footer",
  "A copy of your data at any time",
];

export default function PricingPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
        <PageIntro
          title={`Free for ${TRIAL_DAYS} days, then one simple price`}
          text="Both plans include everything in Teachwise. The only difference is how long you pay for."
        />
        <div className="mt-10 motion-safe:animate-rise motion-safe:[animation-delay:160ms] lg:mt-14">
          <PlanPrices />
        </div>
        <section className="mt-14 motion-safe:animate-rise motion-safe:[animation-delay:240ms] lg:mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Included in both plans
          </h2>
          <FactList
            facts={INCLUDED}
            className="mt-6 sm:grid-cols-2 lg:grid-cols-3"
          />
        </section>
        <div className="mt-16 grid gap-14 border-t border-border pt-14 lg:mt-24 lg:grid-cols-[4fr_7fr] lg:gap-16 lg:pt-20">
          <section>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">
              How the trial works
            </h2>
            <TrialTimeline />
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              Paying for Teachwise
            </h2>
            <QuestionList questions={PAYMENT_QUESTIONS} />
          </section>
        </div>
      </div>
      <ClosingCall hasPricingLink={false} />
    </>
  );
}
