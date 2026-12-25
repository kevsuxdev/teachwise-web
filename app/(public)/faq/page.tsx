import type { Metadata } from "next";
import { TextLink } from "@/components/ui/text-link.component";
import { ClosingCall } from "@/features/marketing/components/closing-call.component";
import { PageIntro } from "@/features/marketing/components/page-intro.component";
import { QuestionList } from "@/features/marketing/components/question-list.component";
import { QUESTION_GROUPS } from "@/features/marketing/services/questions.service";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about class lists, grading, plans, payment and privacy in Teachwise.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
        <PageIntro
          title="Questions teachers ask"
          text={
            <>
              Can’t find yours? <TextLink href="/contact">Write to us</TextLink>
              .
            </>
          }
        />
        <div className="mt-12 flex flex-col gap-14 motion-safe:animate-rise motion-safe:[animation-delay:160ms] lg:mt-16">
          {QUESTION_GROUPS.map(({ title, questions }) => (
            <section
              key={title}
              className="grid gap-4 lg:grid-cols-[4fr_8fr] lg:gap-12"
            >
              <h2 className="text-xl font-semibold tracking-tight lg:pt-4">
                {title}
              </h2>
              <QuestionList questions={questions} />
            </section>
          ))}
        </div>
      </div>
      <ClosingCall />
    </>
  );
}
