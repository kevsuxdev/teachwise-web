import { z } from "zod";

export const planIdSchema = z.enum(["monthly", "annual"]);

export const checkoutSchema = z.object({ plan: planIdSchema });

export type CheckoutInput = z.infer<typeof checkoutSchema>;
