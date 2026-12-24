import type { ReactNode } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";

type AssessmentRowProps = {
  id: string;
  title: string;
  details: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
};

export function AssessmentRow({
  id,
  title,
  details,
  icon,
  children,
}: AssessmentRowProps) {
  return (
    <ListRow
      className={
        icon
          ? "grid-cols-[1.25rem_minmax(0,1fr)_auto]"
          : "grid-cols-[minmax(0,1fr)_auto]"
      }
    >
      {icon && <span className="flex h-6 items-center self-start">{icon}</span>}
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words">
          <RowLink href={`/assessments/${id}`}>{title}</RowLink>
        </h3>
        <p className="break-words text-muted first-letter:uppercase">
          {details}
        </p>
      </div>
      {children && (
        <p className="text-right text-muted tabular-nums">{children}</p>
      )}
    </ListRow>
  );
}
