"use client";

import { useEffect, useRef } from "react";

export function HashTarget({ id }: { id: string }) {
  const targetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.location.hash === `#${id}`) {
      targetRef.current?.scrollIntoView();
    }
  }, [id]);

  return <span ref={targetRef} id={id} className="block scroll-mt-6" />;
}
