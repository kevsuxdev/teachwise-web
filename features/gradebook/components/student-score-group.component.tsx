import Link from "next/link";
import type { ScoreStatus } from "@/features/assessments/types/assessment.type";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import type { AssessmentGroup } from "@/features/gradebook/services/assessment-group.service";
import { describeScore } from "@/features/gradebook/services/score-description.service";
import type {
  GradingSetup,
  StudentGrades,
} from "@/features/gradebook/types/gradebook.type";
import { formatDate } from "@/lib/format-date";

const SCORE_CLASS_NAMES: Record<ScoreStatus, string> = {
  scored: "font-medium",
  missing: "text-warning",
  exempt: "text-muted",
  ungraded: "text-muted",
};

type StudentScoreGroupProps = {
  group: AssessmentGroup;
  setup: GradingSetup;
  grade: number | null;
  scores: StudentGrades["scores"];
};

export function StudentScoreGroup({
  group: { category, assessments },
  setup,
  grade,
  scores,
}: StudentScoreGroupProps) {
  const isWeighted = setup.categories.length > 0;

  return (
    <section className="border-b border-border">
      {isWeighted && (
        <div className="flex items-baseline justify-between gap-4 bg-surface/60 px-5 py-2.5 text-sm sm:px-6">
          <h3 className="min-w-0 font-medium break-words">
            {category ? category.name : "No category"}
            <span className="font-normal text-muted">
              {category
                ? `, ${category.weight}% of the grade`
                : ", not counted"}
            </span>
          </h3>
          {category && (
            <p className="font-medium tabular-nums">
              <GradeValue grade={grade} />
            </p>
          )}
        </div>
      )}
      {assessments.length === 0 ? (
        <p className="px-5 py-3 text-sm text-muted sm:px-6">
          No assessments yet
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {assessments.map(({ id, title, heldOn, maxScore }) => {
            const recorded = scores.find(
              ({ assessmentId }) => assessmentId === id,
            );

            return (
              <li
                key={id}
                className="flex items-baseline justify-between gap-4 px-5 py-2.5 sm:px-6"
              >
                <p className="min-w-0 break-words">
                  <Link
                    href={`/assessments/${id}`}
                    className="rounded-sm hover:underline"
                  >
                    {title}
                  </Link>
                  <span className="block text-sm text-muted">
                    {formatDate(heldOn)}
                  </span>
                </p>
                <p
                  className={`shrink-0 text-right text-sm tabular-nums ${SCORE_CLASS_NAMES[recorded?.status ?? "ungraded"]}`}
                >
                  {describeScore(recorded, maxScore, setup.missingScoreRule)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
