import Form from "next/form";
import { Button } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import type { ClassListFilters } from "@/features/classes/services/class-filters.service";
import type { Subject } from "@/features/subjects/types/subject.type";

type ClassFiltersProps = {
  filters: ClassListFilters;
  isFiltered: boolean;
  subjects: Subject[];
  academicPeriods: AcademicPeriod[];
};

export function ClassFilters({
  filters,
  isFiltered,
  subjects,
  academicPeriods,
}: ClassFiltersProps) {
  return (
    <Form
      key={JSON.stringify(filters)}
      action="/classes"
      role="search"
      aria-label="Classes"
      className="mb-6 grid grid-cols-2 items-end gap-4 *:first:col-span-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] lg:*:first:col-span-1"
    >
      <TextField
        label="Search"
        name="search"
        type="search"
        placeholder="Class or section"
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
        label="Academic period"
        name="academicPeriodId"
        defaultValue={filters.academicPeriodId ?? ""}
      >
        <option value="">All periods</option>
        {academicPeriods.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Status"
        name="status"
        defaultValue={filters.status ?? ""}
      >
        <option value="">In use</option>
        <option value="archived">Archived</option>
        <option value="all">All</option>
      </SelectField>
      <div className="flex gap-3">
        <Button type="submit" variant="secondary">
          Filter
        </Button>
        {isFiltered && (
          <ButtonLink href="/classes" variant="quiet">
            Clear
          </ButtonLink>
        )}
      </div>
    </Form>
  );
}
