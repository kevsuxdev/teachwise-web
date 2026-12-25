import "server-only";
import { cache } from "react";
import { z } from "zod";
import type {
  Payment,
  Subscription,
} from "@/features/subscription/types/subscription.type";
import {
  planIdSchema,
  type CheckoutInput,
} from "@/features/subscription/validations/subscription.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const PATH = "/users/me/subscription";
const CHECKOUT_TIMEOUT_MS = 30_000;

const subscriptionSchema: z.ZodType<Subscription> = z.object({
  status: z.enum(["trial", "active", "ended"]),
  plan: planIdSchema.nullable(),
  endsAt: z.string(),
  isCanceled: z.boolean(),
  isPaymentAvailable: z.boolean(),
  plans: z.array(
    z.object({
      id: planIdSchema,
      name: z.string(),
      amountCentavos: z.number(),
      period: z.enum(["month", "year"]),
      isAvailable: z.boolean(),
    }),
  ),
});

const paymentPageSchema = createPageSchema<Payment>(
  z.object({
    id: z.string(),
    plan: planIdSchema,
    amountCentavos: z.number(),
    paidAt: z.string(),
    coversUntil: z.string(),
  }),
);

export const getSubscription = cache((): Promise<Subscription> =>
  getAuthorized(PATH, subscriptionSchema),
);

export function getPayments(page: number): Promise<Page<Payment>> {
  return getAuthorized(`${PATH}/payments`, paymentPageSchema, {
    page,
    pageSize: MAX_PAGE_SIZE,
  });
}

export async function startCheckout(checkout: CheckoutInput): Promise<string> {
  const { url } = await postAuthorized(
    `${PATH}/checkouts`,
    checkout,
    z.object({ url: z.url({ protocol: /^https$/ }) }),
    CHECKOUT_TIMEOUT_MS,
  );
  return url;
}

export function savePlanCanceled(isCanceled: boolean): Promise<void> {
  return sendAuthorized("put", `${PATH}/cancellation`, { isCanceled });
}

export async function confirmPayment(id: string): Promise<boolean> {
  const { isPaid } = await postAuthorized(
    `${PATH}/payments/${id}/confirmation`,
    {},
    z.object({ isPaid: z.boolean() }),
  );
  return isPaid;
}
