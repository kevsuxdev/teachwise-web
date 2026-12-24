import type { ReactNode } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";

type AssessmentRowProps = {
  id: string;
  title: string;
  details: string;
  children?: ReactNode;
};

export function AssessmentRow({
  id,
  title,
  details,
  children,
}: AssessmentRowProps) {
  return (
    <ListRow className="grid-cols-[minmax(0,1fr)_auto]">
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
