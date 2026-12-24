import { SearchIcon } from "@/components/icons/search.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";

export function NoMatches({ title }: { title: string }) {
  return (
    <EmptyMessage
      icon={<SearchIcon />}
      title={title}
      text="Check the spelling, or clear the filters to see the whole list."
    />
  );
}
