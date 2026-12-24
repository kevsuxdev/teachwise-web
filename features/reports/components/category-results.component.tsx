import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { ResultBar } from "@/features/reports/components/result-bar.component";
import type { CategoryReport } from "@/features/reports/types/report.type";

type CategoryResultsProps = {
  categories: CategoryReport[];
  passingGrade: number;
};

export function CategoryResults({
  categories,
  passingGrade,
}: CategoryResultsProps) {
  return (
    <Card className="print:break-inside-avoid">
      <CardHeader title="Categories" />
      <p className="px-5 pt-5 text-sm text-muted sm:px-6">
        Class averages. The dashed line marks {passingGrade}%.
      </p>
      <ul className="flex flex-col gap-5 px-5 py-5 text-sm sm:px-6">
        {categories.map(({ id, name, weight, average }) => (
          <li key={id}>
            <div className="mb-2.5 flex items-baseline justify-between gap-4">
              <p className="min-w-0 break-words">
                <span className="font-medium">{name}</span>
                <span className="text-muted">, {weight}% of the grade</span>
              </p>
              <p className="font-medium tabular-nums">
                <GradeValue grade={average} />
              </p>
            </div>
            <ResultBar result={average} passingGrade={passingGrade} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
