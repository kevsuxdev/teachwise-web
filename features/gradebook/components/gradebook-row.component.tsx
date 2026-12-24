import Link from "next/link";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { ScoreValue } from "@/features/gradebook/components/score-value.component";
import type { AssessmentGroup } from "@/features/gradebook/services/assessment-group.service";
import type { StudentGrades } from "@/features/gradebook/types/gradebook.type";
import { getListedName } from "@/features/students/services/student-name.service";

type GradebookRowProps = {
  classId: string;
  groups: AssessmentGroup[];
  grades: StudentGrades;
};

const CELL_CLASS_NAME = "px-3 py-2.5 text-right tabular-nums print:px-1.5";

export function GradebookRow({ classId, groups, grades }: GradebookRowProps) {
  const { student, grade, isComplete, categories, scores } = grades;
  const scoreByAssessment = new Map(
    scores.map((score) => [score.assessmentId, score]),
  );
  const gradeByCategory = new Map(
    categories.map((category) => [category.categoryId, category.grade]),
  );

  return (
    <tr className="group">
      <th
        scope="row"
        className="sticky left-0 z-1 max-w-40 min-w-36 bg-card py-2.5 pr-3 pl-5 text-left font-medium break-words transition-colors group-hover:bg-surface sm:max-w-56 sm:min-w-44 sm:pl-6 print:static print:min-w-0"
      >
        <Link
          href={`/classes/${classId}/students/${student.id}`}
          className="rounded-sm hover:underline"
        >
          {getListedName(student)}
        </Link>
      </th>
      <td className={`${CELL_CLASS_NAME} font-semibold`}>
        <GradeValue grade={grade} isComplete={isComplete} />
      </td>
      {groups.flatMap(({ category, assessments }) => [
        ...assessments.map(({ id }, index) => (
          <td
            key={id}
            className={`${CELL_CLASS_NAME} ${index === 0 ? "border-l border-border" : ""}`}
          >
            <ScoreValue {...scoreByAssessment.get(id)} />
          </td>
        )),
        category && (
          <td
            key={category.id}
            className={`${CELL_CLASS_NAME} bg-surface/60 ${assessments.length === 0 ? "border-l border-border" : ""}`}
          >
            <GradeValue grade={gradeByCategory.get(category.id) ?? null} />
          </td>
        ),
      ])}
    </tr>
  );
}
