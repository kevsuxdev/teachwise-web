import "server-only";
import { cache } from "react";
import { z } from "zod";
import type { User } from "@/features/account/types/user.type";
import type {
  ChangePasswordInput,
  ProfileInput,
} from "@/features/account/validations/account.validation";
import { api } from "@/lib/api";
import { getAuthorized } from "@/lib/authorized-request";
import { getAuthorizationHeaders } from "@/lib/session";

const userSchema: z.ZodType<User> = z.object({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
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

export async function deleteAllSessions(): Promise<void> {
  await api.delete("/auth/sessions", {
    headers: await getAuthorizationHeaders(),
  });
}
