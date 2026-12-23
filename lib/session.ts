import "server-only";
import { cookies } from "next/headers";

const SESSION_COOKIE = "teachwise_session";

export type Session = { token: string; expiresAt: Date };

export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function saveSession({ token, expiresAt }: Session): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, token, {
    expires: expiresAt,
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getAuthorizationHeaders(): Promise<{
  Authorization: string;
}> {
  return { Authorization: `Bearer ${(await getSessionToken()) ?? ""}` };
}
