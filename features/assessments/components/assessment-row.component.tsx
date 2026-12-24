import type { ReactNode } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";

type AssessmentRowProps = {
  id: string;
  title: string;
  details: ReactNode;
  leading?: ReactNode;
  children?: ReactNode;
};

export function AssessmentRow({
  id,
  title,
  details,
  leading,
  children,
}: AssessmentRowProps) {
  return (
    <ListRow
      className={
        leading
          ? "grid-cols-[minmax(0,1fr)_auto] @md:grid-cols-[4.75rem_minmax(0,1fr)_auto]"
          : "grid-cols-[minmax(0,1fr)_auto]"
      }
    >
      {leading}
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words">
          <RowLink href={`/assessments/${id}`}>{title}</RowLink>
        </h3>
        <div className="mt-0.5 break-words text-muted">{details}</div>
      </div>
      {children && (
        <p className="text-right text-muted tabular-nums">{children}</p>
      )}
    </ListRow>
  );
}
