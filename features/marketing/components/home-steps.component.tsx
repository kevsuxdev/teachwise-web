import { TextLink } from "@/components/ui/text-link.component";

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

export function HomeSteps() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-6 lg:pb-28">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Set up your first class in three steps
        </h2>
        <TextLink href="/how-it-works">See how it works</TextLink>
      </div>
      <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
        {STEPS.map(({ title, text }, index) => (
          <li
            key={title}
            className="flex gap-4 md:flex-col md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface font-semibold text-link">
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-medium">{title}</h3>
              <p className="mt-1 text-pretty text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
