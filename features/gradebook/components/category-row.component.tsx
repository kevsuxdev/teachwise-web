"use client";

import { Button } from "@/components/ui/button.component";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import type { WrittenCategory } from "@/features/gradebook/components/category-fields.component";

type CategoryRowProps = {
  position: number;
  category: WrittenCategory;
  nameError?: string;
  weightError?: string;
  onChange: (changed: Partial<WrittenCategory>) => void;
  onRemove: () => void;
};

export function CategoryRow({
  position,
  category: { key, name, weight },
  nameError,
  weightError,
  onChange,
  onRemove,
}: CategoryRowProps) {
  const errorId = `category-error-${key}`;
  const hasError = Boolean(nameError ?? weightError);

  return (
    <li>
      <div className="flex items-center gap-2 sm:gap-3">
        <input type="hidden" name="category" value={key} />
        <input
          name={`name-${key}`}
          aria-label={`Name of category ${position}`}
          aria-describedby={hasError ? errorId : undefined}
          aria-invalid={nameError ? true : undefined}
          placeholder="Name"
          autoComplete="off"
          value={name}
          onChange={(event) => onChange({ name: event.target.value })}
          className={`${FIELD_CLASS_NAME} min-w-0 flex-1`}
        />
        <div className="relative w-22 shrink-0 sm:w-28">
          <input
            name={`weight-${key}`}
            aria-label={`Weight of category ${position}, in percent`}
            aria-describedby={hasError ? errorId : undefined}
            aria-invalid={weightError ? true : undefined}
            inputMode="decimal"
            autoComplete="off"
            value={weight}
            onChange={(event) => onChange({ weight: event.target.value })}
            className={`${FIELD_CLASS_NAME} pr-8 text-right tabular-nums`}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted"
          >
            %
          </span>
        </div>
        <Button
          variant="quiet-danger"
          aria-label={`Remove ${name || `category ${position}`}`}
          onClick={onRemove}
        >
          Remove
        </Button>
      </div>
      {hasError && (
        <p id={errorId} className="mt-1.5 text-sm text-danger">
          {[nameError, weightError].filter(Boolean).join(" ")}
        </p>
      )}
    </li>
  );
}
