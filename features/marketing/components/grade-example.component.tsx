import { FactList } from "@/features/marketing/components/fact-list.component";
import { Reveal } from "@/features/marketing/components/reveal.component";
import {
  getCategoryResults,
  getDemoGrade,
  type DemoScores,
} from "@/features/marketing/services/grade-demo.service";

const SCORES: DemoScores = {
  "quiz-1": 18,
  "quiz-2": 22,
  poster: 45,
  midterm: 48,
};

const RULES = [
  "A missing score counts as zero, unless you choose to leave it out.",
  "An exempt score never counts.",
  "A category with no scores yet waits until it has one.",
];

const numberFormat = new Intl.NumberFormat("en-PH", {
  maximumFractionDigits: 2,
});

const RESULT_ENTRANCE =
  "inline-block transition-[opacity,translate] duration-600 ease-arrive waiting:-translate-x-6 waiting:opacity-0 waiting:transition-none";

export function GradeExample() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
        <div>
          <h2 className="text-3xl leading-[1.15] font-semibold tracking-[-0.025em] text-balance sm:text-4xl">
            How a grade is worked out
          </h2>
          <p className="mt-4 max-w-prose text-lg text-pretty text-muted">
            No hidden formula. Add up the points in each category, then multiply
            by its weight. Here is Maria’s grade, from a sample class.
          </p>
          <FactList facts={RULES} className="mt-7" />
        </div>
        <Reveal className="self-start overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full text-right tabular-nums">
            <thead className="border-b border-border text-sm text-muted">
              <tr>
                <th
                  scope="col"
                  className="py-3 pr-2 pl-4 text-left font-medium sm:pl-6"
                >
                  Category
                </th>
                <th scope="col" className="px-2 py-3 font-medium">
                  Points
                </th>
                <th scope="col" className="px-2 py-3 font-medium">
                  Weight
                </th>
                <th scope="col" className="py-3 pr-4 pl-2 font-medium sm:pr-6">
                  Adds
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {getCategoryResults(SCORES).map(
                ({ key, name, weight, points, maxPoints, result }, index) => (
                  <tr key={key}>
                    <th
                      scope="row"
                      className="py-4 pr-2 pl-4 text-left font-medium sm:pl-6"
                    >
                      {name}
                    </th>
                    <td className="px-2 py-4">
                      {points} of {maxPoints}
                      <span className="block text-sm text-muted">
                        {numberFormat.format(result ?? 0)}%
                      </span>
                    </td>
                    <td className="px-2 py-4">{weight}%</td>
                    <td className="py-4 pr-4 pl-2 sm:pr-6">
                      <span
                        className={RESULT_ENTRANCE}
                        style={{ transitionDelay: `${200 + index * 180}ms` }}
                      >
                        {numberFormat.format(((result ?? 0) * weight) / 100)}
                      </span>
                    </td>
                  </tr>
                ),
              )}
            </tbody>
            <tfoot className="border-t border-border bg-surface">
              <tr>
                <th
                  scope="row"
                  colSpan={3}
                  className="py-4 pr-2 pl-4 text-left font-semibold sm:pl-6"
                >
                  Maria’s grade
                </th>
                <td className="py-4 pr-4 pl-2 text-2xl font-semibold tracking-tight sm:pr-6">
                  <span className={`${RESULT_ENTRANCE} delay-800`}>
                    {getDemoGrade(SCORES)}%
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
