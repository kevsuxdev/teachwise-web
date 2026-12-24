import { ClassesIcon } from "@/components/icons/classes.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";
import type { ClassListFilters } from "@/features/classes/services/class-filters.service";

export function EmptyClassList({ status }: Pick<ClassListFilters, "status">) {
  if (status === "archived") {
    return (
      <EmptyMessage
        icon={<ClassesIcon />}
        title="No archived classes"
        text="When a term is over, open a class and archive it. Its records are kept here, and you can restore it at any time."
      />
    );
  }

  return (
    <EmptyMessage
      icon={<ClassesIcon />}
      title="No active classes yet"
      text="Create a class to keep its students, scores and lesson plans in one place."
    >
      <CreateClassLink />
    </EmptyMessage>
  );
}
