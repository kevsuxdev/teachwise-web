import { ButtonLink } from "@/components/ui/button-link.component";
import { createFilteredPath } from "@/lib/list-filters";
import { MAX_PAGE_SIZE } from "@/lib/page";

type PaginationProps = {
  path: string;
  filters?: Record<string, string | undefined>;
  page: number;
  pageSize?: number;
  total: number;
};

export function Pagination({
  path,
  filters,
  page,
  pageSize = MAX_PAGE_SIZE,
  total,
}: PaginationProps) {
  const createPagePath = (target: number) =>
    createFilteredPath(path, { ...filters, page: target });
  const pageCount = Math.ceil(total / pageSize);

  if (pageCount <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 text-sm sm:px-6"
    >
      <p className="text-muted">
        Page {page} of {pageCount}
      </p>
      <div className="flex gap-3">
        {page > 1 && (
          <ButtonLink href={createPagePath(page - 1)} variant="secondary">
            Previous
          </ButtonLink>
        )}
        {page < pageCount && (
          <ButtonLink href={createPagePath(page + 1)} variant="secondary">
            Next
          </ButtonLink>
        )}
      </div>
    </nav>
  );
}
