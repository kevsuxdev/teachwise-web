import { ButtonLink } from "@/components/ui/button-link.component";
import { MAX_PAGE_SIZE } from "@/lib/page";

type PaginationProps = { path: string; page: number; total: number };

export function Pagination({ path, page, total }: PaginationProps) {
  const pageCount = Math.ceil(total / MAX_PAGE_SIZE);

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
          <ButtonLink href={`${path}?page=${page - 1}`} variant="secondary">
            Previous
          </ButtonLink>
        )}
        {page < pageCount && (
          <ButtonLink href={`${path}?page=${page + 1}`} variant="secondary">
            Next
          </ButtonLink>
        )}
      </div>
    </nav>
  );
}
