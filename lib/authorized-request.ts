import "server-only";
import { notFound, redirect } from "next/navigation";
import type { z } from "zod";
import { api, isApiError, REQUEST_TIMEOUT_MS } from "@/lib/api";
import { getAuthorizationHeaders, getSessionToken } from "@/lib/session";

export async function getAuthorized<Data>(
  path: string,
  schema: z.ZodType<Data>,
  params?: Record<string, string | number | boolean | undefined>,
): Promise<Data> {
  if (!(await getSessionToken())) {
    redirect("/login");
  }

  try {
    const { data } = await api.get<unknown>(path, {
      headers: await getAuthorizationHeaders(),
      params,
    });
    return schema.parse(data);
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    if (isApiError(error, 404)) {
      notFound();
    }

    throw error;
  }
}

export async function postAuthorized<Data>(
  path: string,
  body: object,
  schema: z.ZodType<Data>,
  timeout = REQUEST_TIMEOUT_MS,
): Promise<Data> {
  const { data } = await api.post<unknown>(path, body, {
    headers: await getAuthorizationHeaders(),
    timeout,
  });
  return schema.parse(data);
}

export async function sendAuthorized(
  method: "put" | "patch" | "delete",
  path: string,
  body?: object,
): Promise<void> {
  await api.request({
    method,
    url: path,
    data: body,
    headers: await getAuthorizationHeaders(),
  });
}
