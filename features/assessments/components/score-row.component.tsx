"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import type { StudentScore } from "@/features/assessments/types/assessment.type";
import { getListedName } from "@/features/students/services/student-name.service";

export const SCORE_COLUMNS =
  "@3xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]";

type ScoreRowProps = StudentScore & { error?: string };

export function ScoreRow({ student, status, score, error }: ScoreRowProps) {
  const [chosenStatus, setChosenStatus] = useState(
    status === "ungraded" ? "scored" : status,
  );
  const [writtenScore, setWrittenScore] = useState(score?.toString() ?? "");
  const hasScore = chosenStatus === "scored";
  const name = `${student.firstName} ${student.lastName}`;
  const errorId = `score-error-${student.id}`;

  return (
    <li
      className={`grid items-center gap-x-4 gap-y-2 px-5 py-3 sm:grid-cols-[1fr_auto] sm:px-6 @3xl:gap-x-6 ${SCORE_COLUMNS}`}
    >
      <p className="min-w-0 font-medium break-words">
        {getListedName(student)}
      </p>
      <div className="flex gap-3 @3xl:contents">
        <input type="hidden" name="studentId" value={student.id} />
        <input
          name={`score-${student.id}`}
          aria-label={`Score for ${name}`}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? true : undefined}
          inputMode="decimal"
          autoComplete="off"
          disabled={!hasScore}
          value={hasScore ? writtenScore : ""}
          onChange={(event) => setWrittenScore(event.target.value)}
          className={`${FIELD_CLASS_NAME} max-w-24 text-right @3xl:max-w-none tabular-nums disabled:border-border disabled:bg-background`}
        />
        <div className="relative w-32 @3xl:w-auto">
          <select
            name={`status-${student.id}`}
            aria-label={`Result for ${name}`}
            value={chosenStatus}
            onChange={(event) =>
              setChosenStatus(event.target.value as typeof chosenStatus)
            }
            className={`${FIELD_CLASS_NAME} appearance-none pr-9`}
          >
            <option value="scored">Score</option>
            <option value="missing">Missing</option>
            <option value="exempt">Exempt</option>
          </select>
          <ChevronDownIcon className="pointer-events-none absolute inset-y-0 right-3 my-auto size-5 text-muted" />
        </div>
      </div>
      {error && (
        <p
          id={errorId}
          className="text-sm text-danger sm:col-span-2 sm:text-right @3xl:col-span-3"
        >
          {error}
        </p>
      )}
    </li>
  );
}
