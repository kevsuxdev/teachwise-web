export type SampleCategory = {
  key: string;
  name: string;
  weight: number;
  result: number | null;
};

const HUNDRED = 100;

export function calculateSampleGrade(
  categories: SampleCategory[],
): number | null {
  const counted = categories.flatMap(({ weight, result }) =>
    result === null
      ? []
      : [
          {
            weight: Math.round(weight * HUNDRED),
            result: Math.round(result * HUNDRED),
          },
        ],
  );
  const usedWeight = counted.reduce((total, { weight }) => total + weight, 0);

  if (usedWeight === 0) {
    return null;
  }

  const total = counted.reduce(
    (sum, { weight, result }) => sum + weight * result,
    0,
  );

  return Math.floor((2 * total + usedWeight) / (2 * usedWeight)) / HUNDRED;
}

export function describeFormula(
  categories: Omit<SampleCategory, "key" | "name">[],
): string {
  const counted = categories.filter(({ result }) => result !== null);
  const usedWeight = counted.reduce(
    (total, { weight }) => total + Math.round(weight * HUNDRED),
    0,
  );
  const products = counted.map(({ result, weight }) => `${result} × ${weight}`);

  return `(${products.join(" + ")}) ÷ ${usedWeight / HUNDRED}`;
}
