import { z } from "zod";
import { createRequiredTextSchema } from "@/lib/text-schema";

const FULL_WEIGHT = 100;
const WEIGHT_PATTERN = /^\d{1,3}(\.\d{1,2})?$/;
const WEIGHT_MESSAGE = `Enter a number above 0, up to ${FULL_WEIGHT}.`;

const rulesSchema = z.object({
  missingScoreRule: z.enum(["zero", "excluded"]),
  averagingMethod: z.enum(["points", "percentages"]),
});

const categoryNameSchema = createRequiredTextSchema("Enter a category name.");

const weightSchema = z
  .string()
  .trim()
  .regex(WEIGHT_PATTERN, WEIGHT_MESSAGE)
  .transform(Number)
  .refine((weight) => weight > 0 && weight <= FULL_WEIGHT, WEIGHT_MESSAGE);

export type GradingSetupInput = z.infer<typeof rulesSchema> & {
  categories: { id?: string; name: string; weight: number }[];
};

type GradingSetupResult = {
  setup: GradingSetupInput;
  fieldErrors: Record<string, string[]>;
  message?: string;
};

export function readWeight(value: string): number {
  return weightSchema.safeParse(value).data ?? 0;
}

export function addWeights(weights: number[]): number {
  const hundredths = weights.reduce(
    (total, weight) => total + Math.round(weight * FULL_WEIGHT),
    0,
  );
  return hundredths / FULL_WEIGHT;
}

export function isFullWeight(total: number): boolean {
  return total === FULL_WEIGHT;
}

export function readGradingSetup(formData: FormData): GradingSetupResult {
  const rules = rulesSchema.parse(Object.fromEntries(formData));
  const categories: GradingSetupInput["categories"] = [];
  const fieldErrors: Record<string, string[]> = {};

  for (const key of formData.getAll("category").map(String)) {
    const writtenName = String(formData.get(`name-${key}`) ?? "");
    const writtenWeight = String(formData.get(`weight-${key}`) ?? "");

    if (!writtenName.trim() && !writtenWeight.trim()) {
      continue;
    }

    const name = categoryNameSchema.safeParse(writtenName);
    const weight = weightSchema.safeParse(writtenWeight);

    if (!name.success) {
      fieldErrors[`name-${key}`] = [name.error.issues[0].message];
    } else if (isTaken(name.data, categories)) {
      fieldErrors[`name-${key}`] = ["You already have this category."];
    }

    if (!weight.success) {
      fieldErrors[`weight-${key}`] = [weight.error.issues[0].message];
    }

    categories.push({
      id: z.uuid().safeParse(key).data,
      name: name.data ?? "",
      weight: weight.data ?? 0,
    });
  }

  return {
    setup: { ...rules, categories },
    fieldErrors,
    message: findProblem(categories, fieldErrors),
  };
}

function isTaken(name: string, categories: { name: string }[]): boolean {
  return categories.some(
    (category) => category.name.toLowerCase() === name.toLowerCase(),
  );
}

function findProblem(
  categories: { weight: number }[],
  fieldErrors: Record<string, string[]>,
): string | undefined {
  if (Object.keys(fieldErrors).length > 0) {
    return "Nothing was saved yet. Fix the marked fields and try again.";
  }

  const total = addWeights(categories.map(({ weight }) => weight));

  return categories.length === 0 || isFullWeight(total)
    ? undefined
    : `The weights add up to ${total}%. They need to add up to ${FULL_WEIGHT}%.`;
}
