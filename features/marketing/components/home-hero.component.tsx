import { GradeDemo } from "@/features/marketing/components/grade-demo.component";
import { StartLink } from "@/features/marketing/components/start-link.component";

export function HomeHero() {
  return (
    <section className="px-3">
      <div className="rounded-2xl bg-panel text-panel-foreground">
        <div className="mx-auto max-w-6xl px-3 pt-10 pb-3 sm:px-6 sm:pt-14 sm:pb-6 lg:pb-12">
          <div className="px-2 [--link:var(--panel-foreground)] sm:px-0">
            <h1 className="text-[2rem] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-7xl">
              <span className="block motion-safe:animate-rise">
                You enter the scores.
              </span>{" "}
              <span className="block text-balance motion-safe:animate-rise motion-safe:[animation-delay:120ms]">
                Teachwise does the math.
              </span>
            </h1>
            <div className="mt-5 flex flex-col gap-x-12 gap-y-6 motion-safe:animate-rise motion-safe:[animation-delay:200ms] sm:mt-6 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-xl text-lg text-pretty text-panel-muted">
                Grades, attendance, lesson plans and quizzes in one place, for
                teachers and college professors.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:flex-row-reverse">
                <StartLink variant="inverse" size="large" />
                <p className="text-sm text-panel-muted">
                  15 days free, no card needed
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 motion-safe:animate-rise motion-safe:[animation-delay:200ms] lg:mt-9">
            <GradeDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
