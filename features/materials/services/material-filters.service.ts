import {
  MATERIAL_LABELS,
  type MaterialType,
} from "@/features/materials/types/material.type";
import { readTextFilter, type SearchParams } from "@/lib/list-filters";

export type MaterialListFilters = { search?: string; type?: MaterialType };

export const MATERIAL_TYPES = Object.keys(MATERIAL_LABELS) as MaterialType[];

export function readMaterialFilters(params: SearchParams): MaterialListFilters {
  return {
    search: readTextFilter(params.search),
    type: MATERIAL_TYPES.find((type) => type === params.type),
  };
}
