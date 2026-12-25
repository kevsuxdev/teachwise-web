"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { startCheckout } from "@/features/subscription/services/subscription.service";
import { checkoutSchema } from "@/features/subscription/validations/subscription.validation";
import { isApiError } from "@/lib/api";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

export async function openCheckout(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = checkoutSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return { status: "error", message: "Choose one of the plans." };
  }

  let url: string;

  try {
    url = await startCheckout(result.data);
  } catch (error) {
    if (isApiError(error, 409)) {
      refresh();
    }

    return createAuthorizedFailedState(error, {
      409: "Your last payment just came in or is still being processed, so we didn’t start another one. Check your plan above before you pay again.",
      503: "The payment page isn’t responding right now. You haven’t been charged. Try again in a moment.",
    });
  }

  redirect(url);
}
