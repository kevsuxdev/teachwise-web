import {
  KIND_LABELS,
  type ResourceFolder,
  type ResourceKind,
} from "@/features/resources/types/resource.type";
import {
  createOptions,
  readTextFilter,
  type SearchParams,
} from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

export type ResourceFilters = {
  search?: string;
  folderId?: string;
  kind?: ResourceKind;
  tag?: string;
};

const NO_FOLDER = "none";
const MAX_TAG_LENGTH = 30;
const KINDS = Object.keys(KIND_LABELS) as ResourceKind[];

export function readResourceFilters(params: SearchParams): ResourceFilters {
  const tag = readTextFilter(params.tag);

  return {
    search: readTextFilter(params.search),
    folderId:
      params.folderId === NO_FOLDER ? NO_FOLDER : findRecordId(params.folderId),
    kind: KINDS.find((kind) => kind === params.kind),
    tag:
      tag && tag.length <= MAX_TAG_LENGTH && !tag.includes(",")
        ? tag
        : undefined,
  };
}

export function createResourceSelects(
  folders: ResourceFolder[],
  tags: string[],
) {
  return [
    {
      name: "folderId",
      label: "Folder",
      allLabel: "All folders",
      options: [
        ...createOptions(folders),
        { value: NO_FOLDER, label: "No folder" },
      ],
    },
    {
      name: "kind",
      label: "Type",
      allLabel: "All types",
      options: KINDS.map((kind) => ({ value: kind, label: KIND_LABELS[kind] })),
    },
    {
      name: "tag",
      label: "Tag",
      allLabel: "All tags",
      options: tags.map((tag) => ({ value: tag, label: tag })),
    },
  ];
}
