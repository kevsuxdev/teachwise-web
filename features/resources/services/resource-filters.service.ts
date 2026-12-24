import {
  KIND_LABELS,
  type FolderWithUse,
  type ResourceFolder,
  type ResourceKind,
} from "@/features/resources/types/resource.type";
import {
  createOptions,
  readTextFilter,
  type SearchParams,
} from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

export type FileFilters = {
  search?: string;
  kind?: ResourceKind;
  tag?: string;
};

export type ResourceFilters = FileFilters & { folderId?: string };

export const NO_FOLDER = "none";
const MAX_TAG_LENGTH = 30;
const KINDS = Object.keys(KIND_LABELS) as ResourceKind[];

export function readFileFilters(params: SearchParams): FileFilters {
  const tag = readTextFilter(params.tag);

  return {
    search: readTextFilter(params.search),
    kind: KINDS.find((kind) => kind === params.kind),
    tag:
      tag && tag.length <= MAX_TAG_LENGTH && !tag.includes(",")
        ? tag
        : undefined,
  };
}

export function readResourceFilters(params: SearchParams): ResourceFilters {
  return {
    ...readFileFilters(params),
    folderId:
      params.folderId === NO_FOLDER ? NO_FOLDER : findRecordId(params.folderId),
  };
}

export function findMatchingFolders(
  folders: FolderWithUse[],
  { search = "", kind, tag }: FileFilters,
): FolderWithUse[] {
  return kind || tag
    ? []
    : folders.filter(({ name }) =>
        name.toLowerCase().includes(search.toLowerCase()),
      );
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
    ...createFileSelects(tags),
  ];
}

export function createFileSelects(tags: string[]) {
  return [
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
