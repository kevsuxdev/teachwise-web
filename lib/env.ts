import "server-only";
import { z } from "zod";

const envSchema = z.object({
  API_URL: z.url({ protocol: /^https?$/ }),
});

export const env = envSchema.parse({ API_URL: process.env.API_URL });
