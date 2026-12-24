import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { GradebookHead } from "@/features/gradebook/components/gradebook-head.component";
import { GradebookRow } from "@/features/gradebook/components/gradebook-row.component";
import { PrintedSummary } from "@/features/gradebook/components/printed-summary.component";
import {
  getUncategorized,
  groupByCategory,
} from "@/features/gradebook/services/assessment-group.service";
import type { Gradebook } from "@/features/gradebook/types/gradebook.type";

type GradebookTableProps = { classId: string; gradebook: Gradebook };

const MAX_PRINTED_COLUMNS = 12;

export function GradebookTable({ classId, gradebook }: GradebookTableProps) {
  const { setup, assessments, averages, items } = gradebook;
  const groups = groupByCategory(setup, assessments);
  const hasUncategorized = getUncategorized(assessments).length > 0;
  const isPrintable =
    assessments.length + setup.categories.length <= MAX_PRINTED_COLUMNS;

  return (
    <>
      {!isPrintable && <PrintedSummary {...gradebook} />}
      <div
        role="region"
        aria-label="Grades by student"
        tabIndex={0}
        className={`relative overflow-x-auto focus-visible:-outline-offset-2 print:overflow-visible ${isPrintable ? "" : "print:hidden"}`}
      >
        <table className="w-full text-sm print:table-fixed print:text-xs">
          <GradebookHead groups={groups} />
          <tbody className="divide-y divide-border">
            {items.map((grades) => (
              <GradebookRow
                key={grades.student.id}
                classId={classId}
                groups={groups}
                grades={grades}
              />
            ))}
          </tbody>
          <tfoot className="border-t border-border bg-surface text-right font-semibold tabular-nums">
            <tr>
              <th
                scope="row"
                className="sticky left-0 z-1 bg-surface py-3 pr-3 pl-5 text-left sm:pl-6 print:static"
              >
                Class average
              </th>
              <td className="px-3 py-3 print:px-1.5">
                <GradeValue grade={averages.grade} />
              </td>
              {averages.categories.map(({ categoryId, grade }, index) => (
                <td
                  key={categoryId}
                  colSpan={groups[index].assessments.length + 1}
                  className="border-l border-border px-3 py-3 print:px-1.5"
                >
                  <GradeValue grade={grade} />
                </td>
              ))}
              {hasUncategorized && (
                <td
                  colSpan={getUncategorized(assessments).length}
                  className="border-l border-border"
                />
              )}
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}
