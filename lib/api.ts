import "server-only";
import axios, { isAxiosError } from "axios";
import { headers } from "next/headers";
import { env } from "@/lib/env";

export const REQUEST_TIMEOUT_MS = 10_000;

export const api = axios.create({
  baseURL: env.API_URL,
  timeout: REQUEST_TIMEOUT_MS,
});

api.interceptors.request.use(async (config) => {
  config.headers.set("X-Web-Server-Secret", env.WEB_SERVER_SECRET);
  config.headers.set("X-Visitor-Ip", await getVisitorIp());
  return config;
});

async function getVisitorIp(): Promise<string | undefined> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",").at(-1)?.trim();
}

export function isApiError(error: unknown, status?: number): boolean {
  if (!isAxiosError(error)) {
    return false;
  }

  return status === undefined || error.response?.status === status;
}
