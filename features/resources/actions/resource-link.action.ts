"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getTargetPage } from "@/features/resources/services/resource-text.service";
import {
  linkResources,
  unlinkResource,
} from "@/features/resources/services/resource.service";
import type { ResourceTarget } from "@/features/resources/types/resource.type";
import { resourceIdsSchema } from "@/features/resources/validations/resource.validation";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function attachResource(
  target: ResourceTarget,
  resourceId: string,
): Promise<FormState> {
  const result = await link(target, [requireRecordId(resourceId)]);

  if (result.status === "success") {
    refresh();
  }

  return result;
}

export async function attachChosenResources(
  target: ResourceTarget,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const chosen = resourceIdsSchema.safeParse(formData.getAll("resourceId"));

  if (!chosen.success || chosen.data.length === 0) {
    return { status: "error", message: "Choose at least one file." };
  }

  const result = await link(target, chosen.data);

  if (result.status !== "success") {
    return result;
  }

  refresh();
  redirect(getTargetPage(target));
}

export async function detachResource(
  target: ResourceTarget,
  resourceId: string,
): Promise<FormState> {
  try {
    await unlinkResource(
      { ...target, id: requireRecordId(target.id) },
      requireRecordId(resourceId),
    );
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: "This file was already removed.",
    });
  }

  refresh();
  return { status: "success" };
}

async function link(
  target: ResourceTarget,
  resourceIds: string[],
): Promise<FormState> {
  try {
    await linkResources(
      { ...target, id: requireRecordId(target.id) },
      resourceIds,
    );
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "Up to 10 files can be attached, and each has to be in your resources. Choose again.",
      404: "This was deleted in the meantime, so nothing can be attached to it.",
      409: "Up to 10 files can be attached. Remove one first, or choose fewer.",
    });
  }

  return { status: "success" };
}
