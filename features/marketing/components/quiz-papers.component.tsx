import { Screen } from "@/features/marketing/components/screen.component";

export function QuizPapers() {
  return (
    <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
      <figure>
        <figcaption className="mb-3 text-sm font-medium">
          Student copy, version A
        </figcaption>
        <Screen
          name="quiz-student-copy"
          alt="A printed quiz with the school’s header, lines for the name and score, and shuffled questions."
          shape="portrait"
          className="rounded-b-none"
        />
      </figure>
      <figure>
        <figcaption className="mb-3 text-sm font-medium">
          Answer key, version A
        </figcaption>
        <Screen
          name="quiz-answer-key"
          alt="The answer key of the same version, with the correct answers and explanations."
          shape="portrait"
          className="rounded-b-none delay-120"
        />
      </figure>
    </div>
  );
}
