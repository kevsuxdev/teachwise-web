import { TabLink } from "@/components/ui/tab-link.component";
import type { ClassListFilters } from "@/features/classes/services/class-filters.service";
import { createFilteredPath } from "@/lib/list-filters";

const TABS: { label: string; status?: ClassListFilters["status"] }[] = [
  { label: "Active" },
  { label: "Archived", status: "archived" },
  { label: "All", status: "all" },
];

export function ClassStatusTabs({ filters }: { filters: ClassListFilters }) {
  return (
    <nav aria-label="Class status" className="flex gap-6">
      {TABS.map(({ label, status }) => (
        <TabLink
          key={label}
          href={createFilteredPath("/classes", { ...filters, status })}
          isCurrent={filters.status === status}
        >
          {label}
        </TabLink>
      ))}
    </nav>
  );
}
