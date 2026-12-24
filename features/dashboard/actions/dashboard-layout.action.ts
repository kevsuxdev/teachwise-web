"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { saveWidgets } from "@/features/dashboard/services/dashboard-layout.service";
import { widgetNameSchema } from "@/features/dashboard/validations/dashboard-layout.validation";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

const FAILED_MESSAGE = "Your changes couldn’t be saved. Reload and try again.";

export async function saveDashboardLayout(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const names = z.array(widgetNameSchema).safeParse(formData.getAll("widget"));

  if (!names.success) {
    return { status: "error", message: FAILED_MESSAGE };
  }

  const visibleNames = formData.getAll("visible");

  try {
    await saveWidgets(
      names.data.map((name) => ({
        name,
        isVisible: visibleNames.includes(name),
      })),
    );
  } catch (error) {
    return createAuthorizedFailedState(error, { 400: FAILED_MESSAGE });
  }

  refresh();
  redirect("/dashboard");
}
