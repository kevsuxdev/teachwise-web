import "server-only";
import axios, { isAxiosError } from "axios";
import { headers } from "next/headers";
import { env } from "@/lib/env";

const REQUEST_TIMEOUT_MS = 10_000;

export const api = axios.create({
  baseURL: env.API_URL,
  timeout: REQUEST_TIMEOUT_MS,
});

// The API limits requests per visitor, but every request reaches it from this
// server. The secret lets the API trust the visitor address sent with it.
api.interceptors.request.use(async (config) => {
  config.headers.set("X-Web-Server-Secret", env.WEB_SERVER_SECRET);
  config.headers.set("X-Visitor-Ip", await getVisitorIp());
  return config;
});

async function getVisitorIp(): Promise<string | undefined> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  // The nearest proxy adds the last address. Visitors can make up the others.
  return forwardedFor?.split(",").at(-1)?.trim();
}

export function isApiError(error: unknown, status?: number): boolean {
  if (!isAxiosError(error)) {
    return false;
  }

  return status === undefined || error.response?.status === status;
}
