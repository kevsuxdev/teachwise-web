import "server-only";
import { cache } from "react";
import { z } from "zod";
import type { ResourceFilters } from "@/features/resources/services/resource-filters.service";
import {
  FOLDER_COLORS,
  type AttachedResourceList,
  type ColoredFolder,
  type FolderWithUse,
  type Resource,
  type ResourceTarget,
  type ResourceUpload,
  type ResourceWithUses,
  type StorageUse,
} from "@/features/resources/types/resource.type";
import type { NewFileInput } from "@/features/resources/validations/resource.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const resourceFields = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum([
    "pdf",
    "document",
    "presentation",
    "spreadsheet",
    "text",
    "image",
  ]),
  canPreview: z.boolean(),
  sizeBytes: z.number(),
  tags: z.array(z.string()),
  folder: z.object({ id: z.string(), name: z.string() }).nullable(),
  useCount: z.number(),
  createdAt: z.string(),
});

const resourceSchema: z.ZodType<Resource> = resourceFields;

const resourceWithUsesSchema: z.ZodType<ResourceWithUses> =
  resourceFields.extend({
    uses: z.array(
      z.object({
        type: z.enum(["lesson-plan", "assessment"]),
        id: z.string(),
        title: z.string(),
      }),
    ),
  });

const attachedSchema: z.ZodType<AttachedResourceList> = z.object({
  items: z.array(resourceSchema),
  maxItems: z.number(),
  canUpload: z.boolean(),
});

const storageUseSchema: z.ZodType<StorageUse> = z.object({
  usedBytes: z.number(),
  limitBytes: z.number(),
  canUpload: z.boolean(),
});

const uploadSchema: z.ZodType<ResourceUpload> = z.object({
  id: z.string(),
  url: z.url(),
  headers: z.record(z.string(), z.string()),
});

const folderSchema: z.ZodType<FolderWithUse> = z.object({
  id: z.string(),
  name: z.string(),
  color: z.enum(FOLDER_COLORS).nullable(),
  fileCount: z.number(),
  sizeBytes: z.number(),
});

type ResourceQuery = ResourceFilters & {
  page: number;
  pageSize?: number;
  exceptLessonPlanId?: string;
  exceptAssessmentId?: string;
};

export async function getResources(
  query: ResourceQuery,
): Promise<Page<Resource>> {
  return getAuthorized("/resources", createPageSchema(resourceSchema), {
    pageSize: MAX_PAGE_SIZE,
    ...query,
  });
}

export async function getResource(id: string): Promise<ResourceWithUses> {
  return getAuthorized(`/resources/${id}`, resourceWithUsesSchema);
}

export async function getResourceTags(): Promise<string[]> {
  return getAuthorized("/resources/tags", z.array(z.string()));
}

export const getStorageUse = cache(async (): Promise<StorageUse> =>
  getAuthorized("/resources/storage", storageUseSchema),
);

export async function getFileUrl(
  id: string,
  use: "download" | "preview",
): Promise<string> {
  const { url } = await getAuthorized(
    `/resources/${id}/file-url`,
    z.object({ url: z.url() }),
    { use },
  );
  return url;
}

export async function createUpload(
  file: NewFileInput,
): Promise<ResourceUpload> {
  return postAuthorized("/resources", file, uploadSchema);
}

export async function confirmUpload(id: string): Promise<void> {
  await postAuthorized(`/resources/${id}/confirmation`, {}, z.unknown());
}

export async function saveResource(
  id: string,
  details: { name: string; folderId: string | null; tags: string[] },
): Promise<void> {
  await sendAuthorized("put", `/resources/${id}`, details);
}

export async function deleteResource(id: string): Promise<void> {
  await sendAuthorized("delete", `/resources/${id}`);
}

export const getFolders = cache(async (): Promise<Page<FolderWithUse>> =>
  getAuthorized("/resource-folders", createPageSchema(folderSchema), {
    pageSize: MAX_PAGE_SIZE,
  }),
);

export async function getFolder(id: string): Promise<FolderWithUse> {
  return getAuthorized(`/resource-folders/${id}`, folderSchema);
}

export async function createFolder(
  folder: Omit<ColoredFolder, "id">,
): Promise<void> {
  await postAuthorized("/resource-folders", folder, z.unknown());
}

export async function updateFolder({
  id,
  ...folder
}: ColoredFolder): Promise<void> {
  await sendAuthorized("put", `/resource-folders/${id}`, folder);
}

export async function deleteFolder(id: string): Promise<void> {
  await sendAuthorized("delete", `/resource-folders/${id}`);
}

export async function getAttachedResources(
  target: ResourceTarget,
): Promise<AttachedResourceList> {
  return getAuthorized(getTargetPath(target), attachedSchema);
}

export async function linkResources(
  target: ResourceTarget,
  resourceIds: string[],
): Promise<void> {
  await postAuthorized(getTargetPath(target), { resourceIds }, z.unknown());
}

export async function unlinkResource(
  target: ResourceTarget,
  resourceId: string,
): Promise<void> {
  await sendAuthorized("delete", `${getTargetPath(target)}/${resourceId}`);
}

function getTargetPath({ type, id }: ResourceTarget): string {
  return `/${type}s/${id}/resources`;
}
