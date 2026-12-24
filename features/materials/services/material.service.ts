import "server-only";
import { z } from "zod";
import type {
  Material,
  MaterialSummary,
  MaterialType,
} from "@/features/materials/types/material.type";
import type { MaterialInput } from "@/features/materials/validations/material.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const materialSummarySchema = z.object({
  id: z.string(),
  type: z.enum(["questions", "activity", "rubric", "instructions", "rewrite"]),
  title: z.string(),
  isAiAssisted: z.boolean(),
  updatedAt: z.string(),
});

const materialSchema: z.ZodType<Material> = materialSummarySchema.extend({
  content: z.string(),
});

type MaterialFilters = { search?: string; type?: MaterialType; page: number };

type NewMaterial = MaterialInput & Pick<Material, "type" | "isAiAssisted">;

export async function getMaterials(
  filters: MaterialFilters,
): Promise<Page<MaterialSummary>> {
  return getAuthorized("/materials", createPageSchema(materialSummarySchema), {
    pageSize: MAX_PAGE_SIZE,
    ...filters,
  });
}

export async function getMaterial(id: string): Promise<Material> {
  return getAuthorized(`/materials/${id}`, materialSchema);
}

export async function saveNewMaterial(material: NewMaterial): Promise<string> {
  const { id } = await postAuthorized(
    "/materials",
    material,
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveMaterial(
  id: string,
  material: MaterialInput,
): Promise<void> {
  await sendAuthorized("put", `/materials/${id}`, material);
}

export async function deleteMaterial(id: string): Promise<void> {
  await sendAuthorized("delete", `/materials/${id}`);
}
