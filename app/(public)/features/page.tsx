import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge.component";
import { ClosingCall } from "@/features/marketing/components/closing-call.component";
import { FeatureSection } from "@/features/marketing/components/feature-section.component";
import { PageIntro } from "@/features/marketing/components/page-intro.component";
import { FEATURE_AREAS } from "@/features/marketing/services/feature-areas.service";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Gradebook, QR attendance, lesson plans, quizzes with answer keys, calendar, reports and files for teachers and college professors.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
        <PageIntro
          title="Everything for your classes, in one place"
          text="Teachwise covers the work around teaching: planning, recording, grading and reporting. Every plan includes all of it."
        />
        <div className="mt-12 grid gap-12 motion-safe:animate-rise motion-safe:[animation-delay:160ms] lg:mt-16 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="On this page"
            data-jump-links
            className="hidden self-start lg:sticky lg:top-24 lg:block"
          >
            <ul className="flex flex-col">
              {FEATURE_AREAS.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-9 items-center rounded-sm text-sm text-muted transition-colors hover:text-link"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">
            <div className="divide-y divide-border">
              {FEATURE_AREAS.map((area) => (
                <FeatureSection key={area.id} {...area} />
              ))}
            </div>
            <section className="mt-16 rounded-2xl bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold tracking-tight">
                  AI assistant
                </h2>
                <Badge tone="warning">Coming soon</Badge>
              </div>
              <p className="mt-2 max-w-prose text-pretty text-muted">
                It will write first drafts of lesson plans, questions and
                activities for you to edit. It isn’t available yet, and nothing
                you type today is sent to an AI service.
              </p>
            </section>
          </div>
        </div>
      </div>
      <ClosingCall />
    </>
  );
}
