"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { TIME_ZONE_COOKIE } from "@/lib/time-zone";

const ONE_YEAR_IN_SECONDS = 31_536_000;

export function TimeZoneSync() {
  const router = useRouter();

  useEffect(() => {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
    const cookie = `${TIME_ZONE_COOKIE}=${encodeURIComponent(timeZone)}`;

    if (document.cookie.split("; ").includes(cookie)) {
      return;
    }

    document.cookie = `${cookie}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
    router.refresh();
  }, [router]);

  return null;
}
