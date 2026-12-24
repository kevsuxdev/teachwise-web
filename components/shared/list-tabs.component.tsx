import { TabLink } from "@/components/ui/tab-link.component";
import { createFilteredPath } from "@/lib/list-filters";

type ListTabsProps = {
  path: string;
  label: string;
  filters: { status?: string };
  tabs: { label: string; status?: string }[];
  summary: string;
};

export function ListTabs({
  path,
  label,
  filters,
  tabs,
  summary,
}: ListTabsProps) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4 border-b border-border">
      <nav aria-label={label} className="flex gap-6">
        {tabs.map((tab) => (
          <TabLink
            key={tab.label}
            href={createFilteredPath(path, { ...filters, status: tab.status })}
            isCurrent={filters.status === tab.status}
          >
            {tab.label}
          </TabLink>
        ))}
      </nav>
      <p className="text-sm text-muted tabular-nums">{summary}</p>
    </div>
  );
}
