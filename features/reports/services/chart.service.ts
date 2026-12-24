import type { GradeRange } from "@/features/reports/types/report.type";

const FULL_GRADE = 100;
const RANGE_STEP = 20;
const LABEL_STEPS = [10, 20];
const MAX_LABEL_COUNT = 6;
const MAX_TICK_COUNT = 5;
const TICK_STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200];

export function createCountTicks(highest: number): number[] {
  const step =
    TICK_STEPS.find((candidate) => highest / candidate < MAX_TICK_COUNT) ??
    highest;
  const tickCount = Math.max(1, Math.ceil(highest / step));

  return Array.from({ length: tickCount + 1 }, (_, index) => index * step);
}

export function findShownStart(
  distribution: GradeRange[],
  passingGrade: number,
): number {
  const lowestRange =
    distribution.find(({ studentCount }) => studentCount > 0)?.from ?? 0;
  const lowest = Math.min(lowestRange, passingGrade);

  return Math.min(
    Math.floor(lowest / RANGE_STEP) * RANGE_STEP,
    FULL_GRADE - RANGE_STEP * 2,
  );
}

export function createGradeLabels(start: number): number[] {
  const step =
    LABEL_STEPS.find(
      (candidate) => (FULL_GRADE - start) / candidate < MAX_LABEL_COUNT,
    ) ?? RANGE_STEP;

  return Array.from(
    { length: (FULL_GRADE - start) / step + 1 },
    (_, index) => start + index * step,
  );
}

export function createLinePaths(values: (number | null)[]): string {
  return values
    .map((value, index) => {
      if (value === null) {
        return "";
      }

      const isStart = index === 0 || values[index - 1] === null;
      const x = getPointPosition(index, values.length);

      return `${isStart ? "M" : "L"}${x} ${FULL_GRADE - value}`;
    })
    .join(" ")
    .trim();
}

export function getPointPosition(index: number, pointCount: number): number {
  return ((index + 0.5) / pointCount) * 100;
}
