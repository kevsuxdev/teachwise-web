import { ChartFrame } from "@/features/reports/components/chart-frame.component";
import { ChartTable } from "@/features/reports/components/chart-table.component";
import { ChartTooltip } from "@/features/reports/components/chart-tooltip.component";
import {
  createLinePaths,
  getPointPosition,
} from "@/features/reports/services/chart.service";
import type { ResultPoint } from "@/features/reports/services/student-result.service";
import { formatDate } from "@/lib/format-date";

const MAX_POINT_COUNT = 15;
const PERCENT_TICKS = [0, 25, 50, 75, 100];

export function ResultsChart({ points }: { points: ResultPoint[] }) {
  const shown = points.slice(-MAX_POINT_COUNT);
  const series = [
    {
      name: "Class average",
      line: "stroke-chart-context",
      dot: "bg-chart-context",
      values: shown.map(({ classAverage }) => classAverage),
    },
    {
      name: "This student",
      line: "stroke-chart",
      dot: "bg-chart",
      values: shown.map(({ result }) => result),
    },
  ];

  return (
    <div className="px-5 py-5 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        {series.toReversed().map(({ name, dot }) => (
          <p key={name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={`h-0.5 w-4 rounded-full print:[print-color-adjust:exact] ${dot}`}
            />
            {name}
          </p>
        ))}
        {points.length > shown.length && (
          <p className="text-muted sm:ml-auto">
            Latest {shown.length} of {points.length} assessments
          </p>
        )}
      </div>
      <ChartFrame
        label="Results of this student next to the class average, in date order. The same numbers are in the table below."
        ticks={PERCENT_TICKS}
        unit="%"
        axis={
          <span className="flex justify-between">
            <span>{formatDate(shown[0].heldOn)}</span>
            <span>{formatDate(shown[shown.length - 1].heldOn)}</span>
          </span>
        }
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden
          className="absolute inset-0 size-full overflow-visible"
        >
          {series.map(({ name, line, values }) => (
            <path
              key={name}
              d={createLinePaths(values)}
              className={line}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex">
          {shown.map(
            ({ id, title, heldOn, classAverage, scoreText }, index) => (
              <div
                key={id}
                className="group/mark relative h-full flex-1 transition-colors hover:bg-foreground/5"
              >
                {series.map(({ name, dot, values }) => {
                  const value = values[index];

                  return (
                    value !== null && (
                      <span
                        key={name}
                        className={`absolute left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-card ${dot}`}
                        style={{ bottom: `${value}%` }}
                      />
                    )
                  );
                })}
                <ChartTooltip
                  position={getPointPosition(index, shown.length)}
                  title={title}
                >
                  <p className="text-muted">{formatDate(heldOn)}</p>
                  <p className="mt-1">This student: {scoreText}</p>
                  <p>Class average: {formatAverage(classAverage)}</p>
                </ChartTooltip>
              </div>
            ),
          )}
        </div>
      </ChartFrame>
      <ChartTable
        headers={["Assessment", "Date", "This student", "Class average"]}
        rows={points.map(({ title, heldOn, scoreText, classAverage }) => [
          title,
          formatDate(heldOn),
          scoreText,
          formatAverage(classAverage),
        ])}
      />
    </div>
  );
}

function formatAverage(average: number | null): string {
  return average === null ? "No scores yet" : `${average}%`;
}
