import "server-only";
import { headers } from "next/headers";

export async function getRequestOrigin(): Promise<string> {
  const requestHeaders = await headers();
  const protocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0];

  return `${protocol ?? "http"}://${requestHeaders.get("host")}`;
}
