"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const MS_PER_SECOND = 1_000;

export function AutoRefresh({ seconds }: { seconds: number }) {
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        router.refresh();
      }
    }, seconds * MS_PER_SECOND);

    return () => clearInterval(timer);
  }, [router, seconds]);

  return null;
}
