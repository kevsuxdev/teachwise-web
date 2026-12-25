"use client";

import { useState } from "react";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import {
  DEMO_CATEGORIES,
  DEMO_STUDENTS,
  getDemoGrade,
  isEveryScoreRecorded,
  readDemoScore,
} from "@/features/marketing/services/grade-demo.service";

const ASSESSMENTS = DEMO_CATEGORIES.flatMap(({ assessments }) => assessments);

export function GradeDemo() {
  const [students, setStudents] = useState(DEMO_STUDENTS);
  const isComplete = students.every(({ scores }) =>
    isEveryScoreRecorded(scores),
  );

  function saveScore(studentName: string, id: string, score: number | null) {
    setStudents((current) =>
      current.map((student) =>
        student.name === studentName
          ? { ...student, scores: { ...student.scores, [id]: score } }
          : student,
      ),
    );
  }

  return (
    <section
      aria-label="Try the gradebook"
      className="overflow-hidden rounded-xl border border-border bg-card text-foreground"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border px-4 py-4 sm:px-6">
        <h2 className="text-lg font-semibold">Algebra 1, Grade 10</h2>
        <p aria-live="polite" className="text-sm text-link">
          {isComplete
            ? "Change any score and the grade follows."
            : "Try it: type a midterm score for Maria."}
        </p>
      </div>
      <table className="w-full text-sm tabular-nums max-sm:block">
        <thead className="text-muted max-sm:hidden">
          <tr>
            <th
              scope="col"
              rowSpan={2}
              className="py-3 pr-3 pl-6 text-left align-bottom font-medium"
            >
              Student
            </th>
            {DEMO_CATEGORIES.map(({ name, weight, assessments }) => (
              <th
                key={name}
                scope="colgroup"
                colSpan={assessments.length}
                className="border-l border-border px-3 pt-3 text-left font-medium text-foreground"
              >
                {name} <span className="font-normal text-muted">{weight}%</span>
              </th>
            ))}
            <th
              scope="col"
              rowSpan={2}
              className="w-40 bg-surface py-3 pr-6 pl-4 text-right align-bottom font-medium text-foreground"
            >
              Grade
            </th>
          </tr>
          <tr>
            {ASSESSMENTS.map(({ id, name, maxScore }) => (
              <th
                key={id}
                scope="col"
                className={`px-3 pt-0.5 pb-3 text-left font-normal ${startsCategory(id) ? "border-l border-border" : ""}`}
              >
                {name}, out of {maxScore}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-border max-sm:block sm:border-t">
          {students.map(({ name, scores }, row) => (
            <tr
              key={name}
              className="max-sm:grid max-sm:grid-cols-4 max-sm:gap-x-2 max-sm:gap-y-2.5 max-sm:px-4 max-sm:py-4 max-sm:last:hidden"
            >
              <th
                scope="row"
                className="text-left font-medium max-sm:col-span-2 max-sm:self-center max-sm:text-base sm:py-2 sm:pr-3 sm:pl-6"
              >
                {name}
              </th>
              {ASSESSMENTS.map(({ id, name: assessment, maxScore }, column) => (
                <td
                  key={id}
                  className={`max-sm:order-2 sm:px-3 sm:py-2 ${startsCategory(id) ? "border-border sm:border-l" : ""}`}
                >
                  <span
                    aria-hidden
                    className="mb-1 block text-xs text-muted sm:hidden"
                  >
                    {assessment}
                  </span>
                  <input
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="?"
                    aria-label={`${assessment} score of ${name}, out of ${maxScore}`}
                    value={scores[id] ?? ""}
                    onChange={(event) =>
                      saveScore(
                        name,
                        id,
                        readDemoScore(event.target.value, maxScore),
                      )
                    }
                    className={`${FIELD_CLASS_NAME} text-center placeholder:text-link placeholder-shown:border-link placeholder-shown:bg-surface motion-safe:animate-write sm:max-w-20`}
                    style={{
                      animationDelay: `${450 + column * 80 + row * 40}ms`,
                    }}
                  />
                </td>
              ))}
              <td
                aria-live="polite"
                className="text-right text-lg font-semibold max-sm:col-span-2 sm:bg-surface sm:py-2 sm:pr-6 sm:pl-4"
              >
                <span
                  className="inline-block motion-safe:animate-rise"
                  style={{ animationDelay: `${800 + row * 60}ms` }}
                >
                  <span
                    key={getDemoGrade(scores)}
                    className="-mx-1.5 inline-block rounded-md px-1.5 transition-colors duration-1000 ease-out motion-reduce:transition-none starting:bg-link/25"
                  >
                    <GradeValue
                      grade={getDemoGrade(scores)}
                      isComplete={isEveryScoreRecorded(scores)}
                    />
                  </span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-4 py-3 text-sm text-muted sm:px-6">
        A sample class. Nothing you type here is saved.
      </p>
    </section>
  );
}

function startsCategory(id: string): boolean {
  return DEMO_CATEGORIES.some(({ assessments }) => assessments[0].id === id);
}
