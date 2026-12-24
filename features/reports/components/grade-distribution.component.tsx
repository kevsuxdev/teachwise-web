import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ChartFrame } from "@/features/reports/components/chart-frame.component";
import { ChartTable } from "@/features/reports/components/chart-table.component";
import { ChartTooltip } from "@/features/reports/components/chart-tooltip.component";
import {
  createCountTicks,
  createGradeLabels,
  findShownStart,
} from "@/features/reports/services/chart.service";
import type { GradeRange } from "@/features/reports/types/report.type";
import { formatCount } from "@/lib/format-count";

const FULL_GRADE = 100;
const LABEL_TURN = 50;

type GradeDistributionProps = {
  distribution: GradeRange[];
  gradedCount: number;
  passingGrade: number;
};

export function GradeDistribution({
  distribution,
  gradedCount,
  passingGrade,
}: GradeDistributionProps) {
  const start = findShownStart(distribution, passingGrade);
  const ranges = distribution.filter(({ from }) => from >= start);
  const ticks = createCountTicks(
    Math.max(...ranges.map(({ studentCount }) => studentCount)),
  );
  const highestTick = ticks[ticks.length - 1];
  const getPosition = (grade: number) =>
    ((grade - start) / (FULL_GRADE - start)) * 100;
  const passingPosition = getPosition(passingGrade);

  return (
    <Card className="print:break-inside-avoid">
      <CardHeader title="Grades" />
      {gradedCount === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No student has a grade yet.
        </p>
      ) : (
        <div className="px-5 py-5 sm:px-6">
          <p className="mb-9 text-sm text-muted">Number of students by grade</p>
          <ChartFrame
            label={`Number of students by grade. ${describeRanges(ranges)}.`}
            ticks={ticks}
            axis={createGradeLabels(start).map((grade) => (
              <span
                key={grade}
                className="absolute -translate-x-1/2"
                style={{ left: `${getPosition(grade)}%` }}
              >
                {grade}%
              </span>
            ))}
          >
            <div className="absolute inset-0 flex">
              {ranges.map((range) => (
                <div
                  key={range.from}
                  className="group/mark relative flex h-full flex-1 items-end justify-center px-px transition-colors hover:bg-foreground/5"
                >
                  <div
                    className="w-full max-w-6 rounded-t-sm bg-chart"
                    style={{
                      height: `${(range.studentCount / highestTick) * 100}%`,
                    }}
                  />
                  <ChartTooltip
                    position={getPosition(range.from)}
                    title={describeRange(range)}
                  >
                    <p>{formatCount(range.studentCount, "student")}</p>
                  </ChartTooltip>
                </div>
              ))}
            </div>
            <div
              className="pointer-events-none absolute -top-5 bottom-0 border-l-[1.5px] border-dashed border-muted"
              style={{ left: `${passingPosition}%` }}
            >
              <span
                className={`absolute top-0 px-2 leading-none whitespace-nowrap ${passingPosition > LABEL_TURN ? "right-0" : "left-0"}`}
              >
                Passing, {passingGrade}%
              </span>
            </div>
          </ChartFrame>
          <ChartTable
            headers={["Grade", "Students"]}
            rows={ranges
              .filter(({ studentCount }) => studentCount > 0)
              .map((range) => [
                describeRange(range),
                String(range.studentCount),
              ])}
          />
        </div>
      )}
    </Card>
  );
}

function describeRange({ from, to }: GradeRange): string {
  return to === FULL_GRADE ? `${from}% to ${to}%` : `${from}% to under ${to}%`;
}

function describeRanges(ranges: GradeRange[]): string {
  return ranges
    .filter(({ studentCount }) => studentCount > 0)
    .map(
      (range) =>
        `${describeRange(range)}: ${formatCount(range.studentCount, "student")}`,
    )
    .join(", ");
}
