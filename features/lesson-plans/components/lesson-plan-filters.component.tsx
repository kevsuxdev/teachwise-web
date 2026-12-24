import Form from "next/form";
import { Button } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import type { ClassSummary } from "@/features/classes/types/class.type";
import type { LessonPlanListFilters } from "@/features/lesson-plans/services/lesson-plan-filters.service";
import type { Subject } from "@/features/subjects/types/subject.type";

type LessonPlanFiltersProps = {
  filters: LessonPlanListFilters;
  isFiltered: boolean;
  classes: ClassSummary[];
  subjects: Subject[];
};

export function LessonPlanFilters({
  filters,
  isFiltered,
  classes,
  subjects,
}: LessonPlanFiltersProps) {
  return (
    <Form
      key={JSON.stringify(filters)}
      action="/lesson-plans"
      role="search"
      aria-label="Lesson plans"
      className="mb-6 grid grid-cols-2 items-end gap-4 *:first:col-span-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] lg:*:first:col-span-1"
    >
      <TextField
        label="Search"
        name="search"
        type="search"
        placeholder="Title or topic"
        defaultValue={filters.search}
      />
      <SelectField
        label="Subject"
        name="subjectId"
        defaultValue={filters.subjectId ?? ""}
      >
        <option value="">All subjects</option>
        {subjects.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Class"
        name="classId"
        defaultValue={filters.classId ?? ""}
      >
        <option value="">All classes</option>
        {classes.map((option) => (
          <option key={option.id} value={option.id}>
            {getClassLabel(option)}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Status"
        name="status"
        defaultValue={filters.status ?? ""}
      >
        <option value="">All</option>
        <option value="draft">Draft</option>
        <option value="ready">Ready</option>
      </SelectField>
      <div className="flex gap-3">
        <Button type="submit" variant="secondary">
          Filter
        </Button>
        {isFiltered && (
          <ButtonLink href="/lesson-plans" variant="quiet">
            Clear
          </ButtonLink>
        )}
      </div>
    </Form>
  );
}
