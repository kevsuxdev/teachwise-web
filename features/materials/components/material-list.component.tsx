import { redirect } from "next/navigation";
import { SparkleIcon } from "@/components/icons/sparkle.icon";
import { AiAssistedBadge } from "@/components/shared/ai-assisted-badge.component";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { ListRow } from "@/components/shared/list-row.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RowLink } from "@/components/ui/row-link.component";
import {
  MATERIAL_TYPES,
  readMaterialFilters,
} from "@/features/materials/services/material-filters.service";
import { getMaterials } from "@/features/materials/services/material.service";
import { MATERIAL_LABELS } from "@/features/materials/types/material.type";
import { describeResults } from "@/lib/format-count";
import { formatMoment } from "@/lib/format-date";
import { parsePageNumber } from "@/lib/page";
import { getTimeZone } from "@/lib/today";

const MATERIAL_COLUMNS =
  "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_12rem_7rem]";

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

  if (total === 0 && !isFiltered) {
    return (
      <ListCard>
        <EmptyMessage
          icon={<SparkleIcon />}
          title="Nothing saved yet"
          text="Questions, activities, rubrics and other texts that the AI assistant writes for you are kept here."
        />
      </ListCard>
    );
  }

  const summary = describeResults(total, isFiltered, "material");

  return (
    <ListCard
      toolbar={
        <>
          <CardHeader title={summary} />
          <ListFilters
            path="/assistant/materials"
            label="Materials"
            searchLabel="Search by title"
            filters={filters}
            isFiltered={isFiltered}
            summary={summary}
            selects={[
              {
                name: "type",
                label: "Type",
                allLabel: "All types",
                options: MATERIAL_TYPES.map((type) => ({
                  value: type,
                  label: MATERIAL_LABELS[type],
                })),
              },
            ]}
          />
        </>
      }
    >
      {total === 0 ? (
        <NoMatches title="No materials match" />
      ) : (
        <>
          <ListColumns className={MATERIAL_COLUMNS}>
            <span>Title</span>
            <span>Type</span>
            <span>Last changed</span>
          </ListColumns>
          <ul className="divide-y divide-border">
            {items.map(({ id, type, title, isAiAssisted, updatedAt }) => (
              <ListRow key={id} className={MATERIAL_COLUMNS}>
                <h3 className="min-w-0 text-base font-medium break-words">
                  <RowLink href={`/assistant/materials/${id}`}>{title}</RowLink>
                </h3>
                <p className="text-muted @3xl:text-foreground">
                  <span className="sr-only">Type: </span>
                  {MATERIAL_LABELS[type]}
                </p>
                <p className="text-muted">
                  <span className="sr-only">Last changed: </span>
                  {formatMoment(updatedAt, timeZone)}
                </p>
                {isAiAssisted && (
                  <p className="mt-1 @3xl:mt-0 @3xl:justify-self-end">
                    <AiAssistedBadge />
                  </p>
                )}
              </ListRow>
            ))}
          </ul>
        </>
      )}
      <Pagination
        path="/assistant/materials"
        filters={filters}
        page={page}
        total={total}
      />
    </ListCard>
  );
}
