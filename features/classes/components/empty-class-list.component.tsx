import type { ReactNode } from "react";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { SearchIcon } from "@/components/icons/search.icon";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";
import type { ClassListFilters } from "@/features/classes/services/class-filters.service";

type EmptyClassListProps = {
  status: ClassListFilters["status"];
  isFiltered: boolean;
};

export function EmptyClassList({ status, isFiltered }: EmptyClassListProps) {
  if (isFiltered) {
    return (
      <EmptyMessage
        icon={<SearchIcon className="size-6" />}
        title="No classes match"
        text="Check the spelling, or clear the filters to see every class here."
      />
    );
  }

  if (status === "archived") {
    return (
      <EmptyMessage
        icon={<ClassesIcon className="size-6" />}
        title="No archived classes"
        text="When a term is over, open a class and archive it. Its records are kept here, and you can restore it at any time."
      />
    );
  }

  return (
    <EmptyMessage
      icon={<ClassesIcon className="size-6" />}
      title="No active classes yet"
      text="Create a class to keep its students, scores and lesson plans in one place."
    >
      <CreateClassLink />
    </EmptyMessage>
  );
}

type EmptyMessageProps = {
  icon: ReactNode;
  title: string;
  text: string;
  children?: ReactNode;
};

function EmptyMessage({ icon, title, text, children }: EmptyMessageProps) {
  return (
    <div className="flex flex-col items-center px-5 py-14 text-center sm:px-6">
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-surface text-link">
        {icon}
      </span>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1.5 max-w-sm text-sm text-pretty text-muted">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
