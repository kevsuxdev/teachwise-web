import Link from "next/link";
import { redirect } from "next/navigation";
import { AiAssistedBadge } from "@/components/shared/ai-assisted-badge.component";
import { Pagination } from "@/components/shared/pagination.component";
import { Card } from "@/components/ui/card.component";
import { MaterialFilters } from "@/features/materials/components/material-filters.component";
import { readMaterialFilters } from "@/features/materials/services/material-filters.service";
import { getMaterials } from "@/features/materials/services/material.service";
import { MATERIAL_LABELS } from "@/features/materials/types/material.type";
import { formatMoment } from "@/lib/format-date";
import { parsePageNumber } from "@/lib/page";
import { getTimeZone } from "@/lib/today";

type MaterialListProps = Pick<
  PageProps<"/assistant/materials">,
  "searchParams"
>;

export async function MaterialList({ searchParams }: MaterialListProps) {
  const params = await searchParams;
  const filters = readMaterialFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, timeZone] = await Promise.all([
    getMaterials({ ...filters, page }),
    getTimeZone(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect("/assistant/materials");
  }

  if (items.length === 0 && !isFiltered) {
    return (
      <p className="max-w-3xl text-pretty text-muted">
        Nothing saved yet. Questions, activities, rubrics and other texts that
        the AI assistant writes for you are kept here.
      </p>
    );
  }

  return (
    <>
      <MaterialFilters filters={filters} isFiltered={isFiltered} />
      {items.length === 0 ? (
        <p className="text-muted">No materials match these filters.</p>
      ) : (
        <Card className="max-w-3xl">
          <ul className="divide-y divide-border">
            {items.map(({ id, type, title, isAiAssisted, updatedAt }) => (
              <li
                key={id}
                className="relative flex items-center justify-between gap-4 px-5 py-3.5 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-surface/60 sm:px-6"
              >
                <div className="min-w-0">
                  <Link
                    href={`/assistant/materials/${id}`}
                    className="font-medium break-words after:absolute after:inset-0"
                  >
                    {title}
                  </Link>
                  <p className="text-sm text-muted">
                    {MATERIAL_LABELS[type]}, changed{" "}
                    {formatMoment(updatedAt, timeZone)}
                  </p>
                </div>
                {isAiAssisted && <AiAssistedBadge />}
              </li>
            ))}
          </ul>
          <Pagination
            path="/assistant/materials"
            filters={filters}
            page={page}
            total={total}
          />
        </Card>
      )}
    </>
  );
}
