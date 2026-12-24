import { TabBar } from "@/components/shared/tab-bar.component";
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
    <TabBar label={label} summary={summary}>
      {tabs.map((tab) => (
        <TabLink
          key={tab.label}
          href={createFilteredPath(path, { ...filters, status: tab.status })}
          isCurrent={filters.status === tab.status}
        >
          {tab.label}
        </TabLink>
      ))}
    </TabBar>
  );
}
