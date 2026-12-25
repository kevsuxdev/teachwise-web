import type { ReactNode } from "react";
import { FactList } from "@/features/marketing/components/fact-list.component";
import { QuizPapers } from "@/features/marketing/components/quiz-papers.component";
import { Reveal } from "@/features/marketing/components/reveal.component";
import { Screen } from "@/features/marketing/components/screen.component";
import type { FeatureArea } from "@/features/marketing/services/feature-areas.service";

export function FeatureSection({
  id,
  title,
  text,
  facts,
  screen,
}: FeatureArea) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 py-12 first:pt-0 last:pb-0 lg:py-16"
    >
      <h2
        id={`${id}-title`}
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-prose text-lg text-pretty text-muted">{text}</p>
      <FactList facts={facts} className="mt-6 sm:grid-cols-2" />
      <FeatureVisual screen={screen} />
    </section>
  );
}

function FeatureVisual({ screen }: Pick<FeatureArea, "screen">) {
  if (screen === "quiz-papers") {
    return (
      <PaperStage>
        <QuizPapers />
      </PaperStage>
    );
  }

  if (screen.name === "lesson-plan") {
    return (
      <PaperStage>
        <Screen
          {...screen}
          shape="portrait"
          className="mx-auto max-w-md shadow-lg"
        />
      </PaperStage>
    );
  }

  return (
    <Reveal className="mt-8">
      <Screen {...screen} />
    </Reveal>
  );
}

function PaperStage({ children }: { children: ReactNode }) {
  return (
    <Reveal className="mt-8 max-h-120 overflow-hidden rounded-xl bg-surface px-5 pt-8 sm:px-10 sm:pt-10">
      {children}
    </Reveal>
  );
}
