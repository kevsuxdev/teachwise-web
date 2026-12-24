import { redirect } from "next/navigation";
import { Readable } from "node:stream";
import { getDataExport } from "@/features/account/services/account.service";
import { isApiError } from "@/lib/api";
import { createDownloadHeaders } from "@/lib/download-headers";
import { getToday } from "@/lib/today";

const TOO_MANY_REQUESTS = 429;

export const maxDuration = 60;

export async function GET(): Promise<Response> {
  const today = await getToday();
  let data: Readable;

  try {
    data = await getDataExport();
  } catch (error) {
    if (isApiError(error, 401)) {
      redirect("/login");
    }

    if (isApiError(error, TOO_MANY_REQUESTS)) {
      return new Response(
        "You downloaded your data several times just now. Wait 15 minutes, then try again.",
        { status: TOO_MANY_REQUESTS },
      );
    }

    throw error;
  }

  return new Response(Readable.toWeb(data) as ReadableStream, {
    headers: createDownloadHeaders(
      `Teachwise data ${today}.json`,
      "application/json",
    ),
  });
}
