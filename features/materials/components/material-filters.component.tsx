import Form from "next/form";
import { Button } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { SelectField } from "@/components/ui/select-field.component";
import { TextField } from "@/components/ui/text-field.component";
import {
  MATERIAL_TYPES,
  type MaterialListFilters,
} from "@/features/materials/services/material-filters.service";
import { MATERIAL_LABELS } from "@/features/materials/types/material.type";

type MaterialFiltersProps = {
  filters: MaterialListFilters;
  isFiltered: boolean;
};

export function MaterialFilters({ filters, isFiltered }: MaterialFiltersProps) {
  return (
    <Form
      key={JSON.stringify(filters)}
      action="/assistant/materials"
      role="search"
      aria-label="Materials"
      className="mb-6 grid max-w-3xl items-end gap-4 sm:grid-cols-[1.5fr_1fr_auto]"
    >
      <TextField
        label="Search"
        name="search"
        type="search"
        placeholder="Title"
        defaultValue={filters.search}
      />
      <SelectField label="Type" name="type" defaultValue={filters.type ?? ""}>
        <option value="">All types</option>
        {MATERIAL_TYPES.map((type) => (
          <option key={type} value={type}>
            {MATERIAL_LABELS[type]}
          </option>
        ))}
      </SelectField>
      <div className="flex gap-3">
        <Button type="submit" variant="secondary">
          Filter
        </Button>
        {isFiltered && (
          <ButtonLink href="/assistant/materials" variant="quiet">
            Clear
          </ButtonLink>
        )}
      </div>
    </Form>
  );
}
