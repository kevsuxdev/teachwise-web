import Link from "next/link";
import type { AssessmentGroup } from "@/features/gradebook/services/assessment-group.service";
import { formatDate } from "@/lib/format-date";

const CELL_CLASS_NAME = "px-3 py-2.5 text-right font-medium print:px-1.5";

export function GradebookHead({ groups }: { groups: AssessmentGroup[] }) {
  const hasCategories = groups.some(({ category }) => category);

  return (
    <thead className="border-b border-border align-bottom">
      {hasCategories && (
        <tr>
          <th className="sticky left-0 z-1 bg-card print:static print:w-40" />
          <th />
          {groups.map(({ category, assessments }) => (
            <th
              key={category?.id ?? "none"}
              scope="colgroup"
              colSpan={assessments.length + (category ? 1 : 0)}
              className="border-l border-border px-3 pt-3 text-left font-semibold print:px-1.5"
            >
              {category?.name ?? "No category"}
              <span className="block text-xs font-normal whitespace-nowrap text-muted print:whitespace-normal">
                {category ? `${category.weight}% of the grade` : "Not counted"}
              </span>
            </th>
          ))}
        </tr>
      )}
      <tr>
        <th
          scope="col"
          className="sticky left-0 z-1 bg-card py-2.5 pr-3 pl-5 text-left font-medium sm:pl-6 print:static print:w-40"
        >
          Student
        </th>
        <th scope="col" className={CELL_CLASS_NAME}>
          Grade
        </th>
        {groups.flatMap(({ category, assessments }) => [
          ...assessments.map(({ id, title, heldOn, maxScore }, index) => (
            <th
              key={id}
              scope="col"
              className={`${CELL_CLASS_NAME} ${index === 0 ? "border-l border-border" : ""}`}
            >
              <Link
                href={`/assessments/${id}`}
                title={`${title}, ${formatDate(heldOn)}`}
                className="ml-auto line-clamp-2 min-w-20 max-w-32 rounded-sm break-words text-link hover:underline print:line-clamp-none print:min-w-0"
              >
                {title}
              </Link>
              <span className="block text-xs font-normal whitespace-nowrap text-muted print:whitespace-normal">
                out of {maxScore}
              </span>
            </th>
          )),
          category && (
            <th
              key={category.id}
              scope="col"
              className={`${CELL_CLASS_NAME} bg-surface/60 ${assessments.length === 0 ? "border-l border-border" : ""}`}
            >
              <span className="sr-only">{category.name} </span>Average
            </th>
          ),
        ])}
      </tr>
    </thead>
  );
}
