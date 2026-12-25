import { Reveal } from "@/features/marketing/components/reveal.component";
import { SectionHeading } from "@/features/marketing/components/section-heading.component";

const TASKS = [
  {
    byHand: "Typing every student’s name",
    withTeachwise: "Import your class list from Excel",
  },
  {
    byHand: "Calling the roll",
    withTeachwise: "Students scan a QR code and check in",
  },
  {
    byHand: "Rewriting a quiz for each row",
    withTeachwise: "Print versions A to D, each with its answer key",
  },
  {
    byHand: "Retyping last year’s lesson plan",
    withTeachwise: "Duplicate it and change only what’s new",
  },
  {
    byHand: "Hunting for missing scores",
    withTeachwise: "See who has work missing in each class",
  },
  {
    byHand: "Remembering every deadline",
    withTeachwise: "Get an email before the day arrives",
  },
];

export function HomeTasks() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[4fr_7fr] lg:gap-16 lg:py-28">
      <SectionHeading title="Less paperwork, more teaching">
        The jobs that fill your evenings, and what they look like in Teachwise.
      </SectionHeading>
      <Reveal>
        <dl className="divide-y divide-border border-y border-border">
          {TASKS.map(({ byHand, withTeachwise }, index) => (
            <div
              key={byHand}
              className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[2fr_3fr] sm:items-baseline"
            >
              <dt className="text-muted">{byHand}</dt>
              <dd
                className="text-lg font-medium text-pretty transition-[opacity,translate] duration-600 ease-arrive waiting:-translate-x-4 waiting:opacity-0 waiting:transition-none"
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                {withTeachwise}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
