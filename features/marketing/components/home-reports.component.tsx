import { Reveal } from "@/features/marketing/components/reveal.component";
import { Screen } from "@/features/marketing/components/screen.component";
import { SectionHeading } from "@/features/marketing/components/section-heading.component";

export function HomeReports() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 lg:py-28">
      <SectionHeading title="See who needs help before the exam">
        Every score you enter also feeds the class report. It lists the students
        with low grades, missing work or falling scores, using limits you set.
        You decide what to do next.
      </SectionHeading>
      <Reveal className="mt-10">
        <Screen
          name="class-report"
          alt="A class report with the class average, how many students are passing, a chart of grades and the average of each category."
        />
      </Reveal>
    </section>
  );
}
