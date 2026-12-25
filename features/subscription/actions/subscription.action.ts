"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { startCheckout } from "@/features/subscription/services/subscription.service";
import type { PlanId } from "@/features/subscription/types/subscription.type";
import { checkoutSchema } from "@/features/subscription/validations/subscription.validation";
import { isApiError } from "@/lib/api";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

export async function openCheckout(plan: PlanId): Promise<FormState> {
  const result = checkoutSchema.safeParse({ plan });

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
      409: "We didn’t start a payment, because your plan is still running or another payment is still being processed. Check your plan before you try again.",
      503: "The payment page isn’t responding right now. You haven’t been charged. Try again in a moment.",
    });
  }

  redirect(url);
}
