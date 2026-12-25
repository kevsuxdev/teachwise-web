import "server-only";
import axios, { isAxiosError, type AxiosError } from "axios";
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

api.interceptors.response.use(undefined, (error: unknown) => {
  throw isAxiosError(error) ? new ApiError(error) : error;
});

class ApiError extends Error {
  readonly status?: number;

  constructor({ config, response, code }: AxiosError) {
    const method = config?.method?.toUpperCase();
    const path = config?.url?.split("?")[0];

    super(`${method} ${path} failed: ${response?.status ?? code}`);
    this.name = "ApiError";
    this.status = response?.status;
  }
}

async function getVisitorIp(): Promise<string | undefined> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",").at(-1)?.trim();
}

export function isApiError(error: unknown, status?: number): error is ApiError {
  return (
    error instanceof ApiError &&
    (status === undefined || error.status === status)
  );
}
