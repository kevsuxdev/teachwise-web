import "server-only";
import { redirect } from "next/navigation";
import type { z } from "zod";
import { api, isApiError } from "@/lib/api";
import { getAuthorizationHeaders, getSessionToken } from "@/lib/session";

export async function getAuthorized<Data>(
  path: string,
  schema: z.ZodType<Data>,
  params?: Record<string, number>,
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

    throw error;
  }
}

export async function postAuthorized<Data>(
  path: string,
  body: object,
  schema: z.ZodType<Data>,
): Promise<Data> {
  const { data } = await api.post<unknown>(path, body, {
    headers: await getAuthorizationHeaders(),
  });
  return schema.parse(data);
}
