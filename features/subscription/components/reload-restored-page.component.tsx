"use client";

import { useEffect } from "react";

export function ReloadRestoredPage() {
  useEffect(() => {
    window.addEventListener("pageshow", reload);
    return () => window.removeEventListener("pageshow", reload);
  }, []);

  return null;
}

function reload({ persisted }: PageTransitionEvent): void {
  if (persisted) {
    window.location.reload();
  }
}
