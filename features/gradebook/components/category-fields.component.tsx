"use client";

import { useRef } from "react";
import { PlusIcon } from "@/components/icons/plus.icon";
import { Button } from "@/components/ui/button.component";
import { CategoryRow } from "@/features/gradebook/components/category-row.component";
import {
  addWeights,
  isFullWeight,
  readWeight,
} from "@/features/gradebook/validations/grading-setup.validation";
import type { FormState } from "@/lib/form-state";

export type WrittenCategory = { key: string; name: string; weight: string };

type CategoryFieldsProps = {
  categories: WrittenCategory[];
  onChange: (categories: WrittenCategory[]) => void;
  fieldErrors: FormState["fieldErrors"];
};

const MAX_CATEGORIES = 20;

export function CategoryFields({
  categories,
  onChange,
  fieldErrors,
}: CategoryFieldsProps) {
  const addedCount = useRef(0);
  const total = addWeights(categories.map(({ weight }) => readWeight(weight)));

  function addCategory() {
    addedCount.current += 1;
    onChange([
      ...categories,
      { key: `new-${addedCount.current}`, name: "", weight: "" },
    ]);
  }

  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium">Categories and weights</legend>
      <p className="mt-0.5 mb-3 max-w-prose text-sm text-muted">
        For example, Quizzes 40% and Exams 60%. Without categories, all
        assessments are graded together.
      </p>
      {categories.length > 0 && (
        <ul className="mb-3 flex flex-col gap-3">
          {categories.map((category, index) => (
            <CategoryRow
              key={category.key}
              position={index + 1}
              category={category}
              nameError={fieldErrors?.[`name-${category.key}`]?.[0]}
              weightError={fieldErrors?.[`weight-${category.key}`]?.[0]}
              onChange={(changed) =>
                onChange(categories.with(index, { ...category, ...changed }))
              }
              onRemove={() => onChange(categories.toSpliced(index, 1))}
            />
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        {categories.length < MAX_CATEGORIES && (
          <Button variant="secondary" onClick={addCategory}>
            <PlusIcon className="size-4" />
            Add a category
          </Button>
        )}
        {categories.length > 0 && (
          <p
            aria-live="polite"
            className={`text-sm font-medium tabular-nums ${isFullWeight(total) ? "text-success" : "text-danger"}`}
          >
            {isFullWeight(total)
              ? "Weights add up to 100%"
              : `Weights add up to ${total}%, not 100%`}
          </p>
        )}
      </div>
    </fieldset>
  );
}
