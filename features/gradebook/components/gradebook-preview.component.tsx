import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";

const CATEGORIES = [
  { name: "Quizzes", weight: 40 },
  { name: "Exams", weight: 60 },
];

const STUDENTS = [
  { name: "Dela Cruz, Juan", grades: [80, 90] },
  { name: "Reyes, Ana", grades: [95, 90] },
  { name: "Santos, Maria", grades: [90, 85] },
];

const getFinalGrade = (grades: number[]) =>
  Math.round(
    grades.reduce(
      (total, grade, index) => total + (grade * CATEGORIES[index].weight) / 100,
      0,
    ),
  );

export function GradebookPreview() {
  return (
    <div aria-hidden>
      <Card className="overflow-hidden">
        <CardHeader title="Algebra 1">
          <p className="text-sm text-muted">Sample gradebook</p>
        </CardHeader>
        <table className="w-full text-right text-sm tabular-nums">
          <thead className="border-b border-border text-muted">
            <tr>
              <th className="py-2.5 pl-6 text-left font-medium">Student</th>
              {CATEGORIES.map(({ name, weight }) => (
                <th key={name} className="px-3 py-2.5 font-medium">
                  {name} {weight}%
                </th>
              ))}
              <th className="bg-surface py-2.5 pr-6 pl-3 font-medium text-foreground">
                Grade
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {STUDENTS.map(({ name, grades }) => (
              <tr key={name}>
                <td className="py-2.5 pl-6 text-left font-medium">{name}</td>
                {grades.map((grade, index) => (
                  <td key={CATEGORIES[index].name} className="px-3 py-2.5">
                    <GradeValue grade={grade} />
                  </td>
                ))}
                <td className="bg-surface py-2.5 pr-6 pl-3 text-base font-semibold">
                  <GradeValue grade={getFinalGrade(grades)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
