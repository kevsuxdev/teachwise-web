import Link from "next/link";
import {
  QUIZ_VERSIONS,
  type QuizVersion,
} from "@/features/quizzes/services/quiz-version.service";
import { createFilteredPath } from "@/lib/list-filters";

type VersionLinksProps = {
  path: string;
  view?: string;
  version?: QuizVersion;
};

export function VersionLinks({ path, view, version }: VersionLinksProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm print:hidden">
      <nav aria-label="Version" className="flex flex-wrap gap-2">
        {[undefined, ...QUIZ_VERSIONS].map((option) => (
          <Link
            key={option ?? "original"}
            href={createFilteredPath(path, { version: option, view })}
            aria-current={option === version ? "page" : undefined}
            className="flex min-h-11 items-center rounded-lg border border-field-border bg-card px-3.5 font-medium transition-colors hover:bg-surface aria-[current=page]:border-link aria-[current=page]:bg-surface aria-[current=page]:text-link pointer-fine:min-h-9"
          >
            {option ? `Version ${option}` : "Your order"}
          </Link>
        ))}
      </nav>
      <p className="text-pretty text-muted">
        Versions A to D shuffle the questions and choices. Each one keeps its
        own answer key.
      </p>
    </div>
  );
}
