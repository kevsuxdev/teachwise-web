import { TextLink } from "@/components/ui/text-link.component";
import { Reveal } from "@/features/marketing/components/reveal.component";

const STEPS = [
  {
    title: "Add your class",
    text: "Name the subject and section, then import the students from Excel.",
  },
  {
    title: "Choose how you grade",
    text: "Set your categories and weights, such as quizzes 30% and exams 40%.",
  },
  {
    title: "Start recording",
    text: "Enter scores and attendance. Grades and reports keep up by themselves.",
  },
];

const STEP_ENTRANCE =
  "transition-[opacity,translate] duration-600 ease-arrive waiting:translate-y-3 waiting:opacity-0 waiting:transition-none";

export function HomeSteps() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-6 lg:pb-28">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Set up your first class in three steps
        </h2>
        <TextLink href="/how-it-works">See how it works</TextLink>
      </div>
      <Reveal>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {STEPS.map(({ title, text }, index) => (
            <li
              key={title}
              className="flex gap-4 md:flex-col md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-link ${STEP_ENTRANCE}`}
                style={{ transitionDelay: `${index * 160}ms` }}
              >
                {index + 1}
              </span>
              <div
                className={STEP_ENTRANCE}
                style={{ transitionDelay: `${index * 160 + 80}ms` }}
              >
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-1 text-pretty text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
