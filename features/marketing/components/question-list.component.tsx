import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import type { Question } from "@/features/marketing/services/questions.service";

export function QuestionList({ questions }: { questions: Question[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {questions.map(({ question, answer }) => (
        <details
          key={question}
          className="group [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-300 details-content:ease-out open:details-content:h-auto motion-reduce:details-content:transition-none"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 font-medium transition-colors hover:text-link [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDownIcon className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-prose pb-5 leading-relaxed text-pretty text-muted">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
