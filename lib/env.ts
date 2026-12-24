import "server-only";
import { z } from "zod";

const MIN_SECRET_LENGTH = 32;

const envSchema = z.object({
  API_URL: z.url({ protocol: /^https?$/ }),
  WEB_SERVER_SECRET: z.string().min(MIN_SECRET_LENGTH),
  SUPPORT_EMAIL: z.email().optional(),
});

export const env = envSchema.parse({
  API_URL: process.env.API_URL,
  WEB_SERVER_SECRET: process.env.WEB_SERVER_SECRET,
  SUPPORT_EMAIL: process.env.SUPPORT_EMAIL || undefined,
});
