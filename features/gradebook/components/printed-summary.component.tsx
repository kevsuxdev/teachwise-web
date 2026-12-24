import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import type { Gradebook } from "@/features/gradebook/types/gradebook.type";
import { getListedName } from "@/features/students/services/student-name.service";

export function PrintedSummary({
  setup,
  averages,
  items,
}: Pick<Gradebook, "setup" | "averages" | "items">) {
  const rows = [
    ...items.map((grades) => ({
      ...grades,
      key: grades.student.id,
      name: getListedName(grades.student),
    })),
    { ...averages, key: "average", name: "Class average", isComplete: true },
  ];

  return (
    <div className="hidden px-6 pb-4 print:block">
      <table className="w-full table-fixed text-xs">
        <thead className="align-bottom">
          <tr>
            <th scope="col" className="w-40 py-2 text-left font-semibold">
              Student
            </th>
            <th scope="col" className="px-1.5 py-2 text-right font-semibold">
              Grade
            </th>
            {setup.categories.map(({ id, name, weight }) => (
              <th
                key={id}
                scope="col"
                className="px-1.5 py-2 text-right font-semibold break-words"
              >
                {name} ({weight}%)
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-y border-border">
          {rows.map(({ key, name, grade, isComplete, categories }) => (
            <tr key={key}>
              <th
                scope="row"
                className="py-2 text-left font-medium break-words"
              >
                {name}
              </th>
              <td className="px-1.5 py-2 text-right font-semibold tabular-nums">
                <GradeValue grade={grade} isComplete={isComplete} />
              </td>
              {categories.map((category) => (
                <td
                  key={category.categoryId}
                  className="px-1.5 py-2 text-right tabular-nums"
                >
                  <GradeValue grade={category.grade} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-muted">
        This class has too many assessments to print each score. Download the
        CSV file to see all of them.
      </p>
    </div>
  );
}
