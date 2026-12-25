import "server-only";
import type { Readable } from "node:stream";
import { cache } from "react";
import { z } from "zod";
import type { User } from "@/features/account/types/user.type";
import type {
  ChangePasswordInput,
  DeleteAccountInput,
  ProfileInput,
} from "@/features/account/validations/account.validation";
import { api } from "@/lib/api";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";
import { getAuthorizationHeaders } from "@/lib/session";

const EXPORT_TIMEOUT_MS = 50_000;

const userSchema: z.ZodType<User> = z.object({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  phonePrefix: z.string().nullable(),
  phoneNumber: z.string().nullable(),
  jobTitle: z.string().nullable(),
  institution: z.string().nullable(),
});

export const getCurrentUser = cache((): Promise<User> =>
  getAuthorized("/users/me", userSchema),
);

export async function saveProfile(profile: ProfileInput): Promise<void> {
  await api.patch("/users/me", profile, {
    headers: await getAuthorizationHeaders(),
  });
}

export async function savePassword(
  passwords: ChangePasswordInput,
): Promise<void> {
  await api.put("/auth/password", passwords, {
    headers: await getAuthorizationHeaders(),
  });
}

export async function getDataExport(): Promise<Readable> {
  const { data } = await api.get<Readable>("/users/me/export", {
    headers: await getAuthorizationHeaders(),
    responseType: "stream",
    timeout: EXPORT_TIMEOUT_MS,
  });
  return data;
}

export async function removeAccount(
  confirmation: DeleteAccountInput,
): Promise<void> {
  await sendAuthorized("delete", "/auth/account", confirmation);
}

export async function deleteAllSessions(): Promise<void> {
  await api.delete("/auth/sessions", {
    headers: await getAuthorizationHeaders(),
  });
}
