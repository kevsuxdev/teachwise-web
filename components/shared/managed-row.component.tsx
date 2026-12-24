import type { ReactNode } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { formatCount } from "@/lib/format-count";
import type { FormState } from "@/lib/form-state";

export const MANAGED_COLUMNS =
  "@3xl:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,2fr)_8.5rem]";

type ManagedRowProps = {
  name: string;
  badge?: ReactNode;
  detailsLabel: string;
  details?: string | null;
  classCount: number;
  editor: ReactNode;
  onDelete: () => Promise<FormState>;
};

export function ManagedRow({
  name,
  badge,
  detailsLabel,
  details,
  classCount,
  editor,
  onDelete,
}: ManagedRowProps) {
  return (
    <ListRow
      isCompact
      className={`grid-cols-[minmax(0,1fr)_auto] ${MANAGED_COLUMNS}`}
    >
      <div className="min-w-0 py-1.5 @3xl:contents">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="min-w-0 text-base font-medium break-words">{name}</h3>
          {badge}
        </div>
        <p className="min-w-0 break-words text-muted empty:hidden @3xl:text-foreground @3xl:empty:block">
          {details && (
            <>
              <span className="sr-only">{detailsLabel}: </span>
              {details}
            </>
          )}
        </p>
        <p className="text-muted tabular-nums">
          {classCount === 0 ? (
            "Not used yet"
          ) : (
            <>
              <span className="@3xl:sr-only">Used by </span>
              {formatCount(classCount, "class", "classes")}
            </>
          )}
        </p>
      </div>
      <div className="-mr-3 flex justify-self-end">
        {editor}
        {classCount === 0 && (
          <ConfirmButton
            variant="quiet-danger"
            label={`Delete ${name}`}
            title={`Delete ${name}?`}
            description="No class uses it, so no records are lost. This can’t be undone."
            confirmLabel="Delete"
            pendingLabel="Deleting…"
            action={onDelete}
          >
            Delete
          </ConfirmButton>
        )}
      </div>
    </ListRow>
  );
}
