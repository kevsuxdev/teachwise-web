import { redirect } from "next/navigation";
import { FolderIcon } from "@/components/icons/folder.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Pagination } from "@/components/shared/pagination.component";
import { RecordChooser } from "@/components/shared/record-chooser.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { attachChosenResources } from "@/features/resources/actions/resource-link.action";
import { UploadLink } from "@/features/resources/components/upload-link.component";
import {
  createResourceSelects,
  readResourceFilters,
} from "@/features/resources/services/resource-filters.service";
import {
  describeResource,
  getTargetPage,
} from "@/features/resources/services/resource-text.service";
import {
  getAttachedResources,
  getFolders,
  getResources,
  getResourceTags,
} from "@/features/resources/services/resource.service";
import type { ResourceTarget } from "@/features/resources/types/resource.type";
import { describeResults } from "@/lib/format-count";
import type { SearchParams } from "@/lib/list-filters";
import { parsePageNumber } from "@/lib/page";

type ResourcePickerProps = {
  target: ResourceTarget;
  title: string;
  backLabel: string;
  query: SearchParams;
};

export async function ResourcePicker({
  target,
  title,
  backLabel,
  query,
}: ResourcePickerProps) {
  const filters = readResourceFilters(query);
  const page = parsePageNumber(query.page);
  const path = `${getTargetPage(target)}/files`;
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, attached, folders, tags] = await Promise.all([
    getResources({
      ...filters,
      page,
      ...(target.type === "lesson-plan"
        ? { exceptLessonPlanId: target.id }
        : { exceptAssessmentId: target.id }),
    }),
    getAttachedResources(target),
    getFolders(),
    getResourceTags(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  const summary = describeResults(total, isFiltered, "file");

  return (
    <>
      <PageHeader
        title={`Attach files to ${title}`}
        description={`${attached.items.length} of ${attached.maxItems} files attached`}
        action={
          <ButtonLink href={getTargetPage(target)} variant="secondary">
            {backLabel}
          </ButtonLink>
        }
      />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={path}
              label="Resources"
              searchLabel="Search by name or tag"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={createResourceSelects(folders.items, tags)}
            />
          )
        }
      >
        {total === 0 && isFiltered && <NoMatches title="No files match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<FolderIcon />}
            title="No files to choose from"
            text="Every file in your resources is already attached here, or you haven’t uploaded any yet."
          >
            {attached.canUpload && <UploadLink />}
          </EmptyMessage>
        )}
        <RecordChooser
          name="resourceId"
          noun="file"
          submitLabel="Attach files"
          records={items.map((resource) => ({
            id: resource.id,
            title: resource.name,
            details: [
              describeResource(resource),
              resource.folder?.name,
              ...resource.tags,
            ]
              .filter(Boolean)
              .join(", "),
          }))}
          action={attachChosenResources.bind(null, target)}
        />
        <Pagination path={path} filters={filters} page={page} total={total} />
      </ListCard>
    </>
  );
}
