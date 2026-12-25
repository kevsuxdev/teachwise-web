import { TextLink } from "@/components/ui/text-link.component";
import { FactList } from "@/features/marketing/components/fact-list.component";
import { QuizPapers } from "@/features/marketing/components/quiz-papers.component";
import { Reveal } from "@/features/marketing/components/reveal.component";
import { SectionHeading } from "@/features/marketing/components/section-heading.component";

const FACTS = [
  "Multiple choice, true or false, short answer and essay.",
  "Your school’s header and footer on every page.",
  "Print, save as PDF or download a Word file.",
];

export function HomeQuizzes() {
  return (
    <section className="overflow-hidden bg-surface">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-20 sm:px-6 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:pt-24">
        <div className="lg:pb-24">
          <SectionHeading title="Write a quiz once, print four versions">
            Keep your questions in a bank and build quizzes from them. Teachwise
            shuffles the questions and choices, and writes a separate answer key
            for each version.
          </SectionHeading>
          <FactList facts={FACTS} className="mt-7" />
          <p className="mt-7">
            <TextLink href="/features#quizzes">More on quizzes</TextLink>
          </p>
        </div>
        <Reveal className="max-h-112 self-end overflow-hidden">
          <QuizPapers />
        </Reveal>
      </div>
    </section>
  );
}
