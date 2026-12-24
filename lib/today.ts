import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { toCalendarDate } from "@/lib/format-date";
import { TIME_ZONE_COOKIE } from "@/lib/time-zone";

const FALLBACK_TIME_ZONE = "UTC";

export async function getTimeZone(): Promise<string> {
  const timeZone = (await cookies()).get(TIME_ZONE_COOKIE)?.value;
  return timeZone && isTimeZone(timeZone) ? timeZone : FALLBACK_TIME_ZONE;
}

export async function getToday(): Promise<string> {
  const timeZone = await getTimeZone();
  await io();
  return toCalendarDate(new Date(), timeZone);
}

function isTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}
