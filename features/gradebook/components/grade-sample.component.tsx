"use client";

import { useState } from "react";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import type { WrittenCategory } from "@/features/gradebook/components/category-fields.component";
import {
  calculateSampleGrade,
  describeFormula,
} from "@/features/gradebook/services/sample-grade.service";
import { readWeight } from "@/features/gradebook/validations/grading-setup.validation";

const SAMPLE_RESULTS = ["85", "92", "78"];
const RESULT_PATTERN = /^\d{1,3}(\.\d{1,2})?$/;

export function GradeSample({ categories }: { categories: WrittenCategory[] }) {
  const [writtenResults, setWrittenResults] = useState<Record<string, string>>(
    {},
  );
  const samples = categories
    .map(({ key, name, weight }, index) => {
      const written =
        writtenResults[key] ?? SAMPLE_RESULTS[index % SAMPLE_RESULTS.length];

      return {
        key,
        name: name.trim(),
        weight: readWeight(weight),
        written,
        result: RESULT_PATTERN.test(written.trim()) ? Number(written) : null,
      };
    })
    .filter(({ name, weight }) => name && weight > 0);

  if (samples.length === 0) {
    return null;
  }

  const grade = calculateSampleGrade(samples);

  return (
    <section
      aria-label="Sample grade"
      className="@container rounded-xl bg-surface px-4 py-4 sm:px-5"
    >
      <h3 className="text-sm font-medium">Try a sample grade</h3>
      <p className="mt-0.5 mb-3 text-sm text-muted">
        Type a result for each category. Clear one to see what happens before it
        has scores.
      </p>
      <ul className="grid gap-x-6 gap-y-2 @lg:grid-cols-2">
        {samples.map(({ key, name, weight, written }) => (
          <li key={key} className="flex items-center justify-between gap-3">
            <label
              htmlFor={`sample-${key}`}
              className="min-w-0 text-sm break-words"
            >
              {name} <span className="text-muted">({weight}%)</span>
            </label>
            <input
              id={`sample-${key}`}
              inputMode="decimal"
              autoComplete="off"
              value={written}
              onChange={(event) =>
                setWrittenResults({
                  ...writtenResults,
                  [key]: event.target.value,
                })
              }
              className={`${FIELD_CLASS_NAME} max-w-20 text-right tabular-nums`}
            />
          </li>
        ))}
      </ul>
      <p
        aria-live="polite"
        className="mt-3 border-t border-border pt-3 text-sm break-words tabular-nums"
      >
        {grade === null ? (
          <span className="text-muted">No grade yet</span>
        ) : (
          <>
            <span className="text-muted">{describeFormula(samples)} = </span>
            <strong className="font-semibold">{grade}%</strong>
          </>
        )}
      </p>
    </section>
  );
}
