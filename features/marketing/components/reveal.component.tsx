"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

export function Reveal(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const isDoneRef = useRef(false);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || isDoneRef.current) {
      return;
    }

    const isInFirstView =
      element.getBoundingClientRect().top < window.innerHeight;
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        isDoneRef.current = isInFirstView || isIntersecting;
        setIsWaiting(!isDoneRef.current);

        if (isDoneRef.current) {
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12%" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} data-waiting={isWaiting || undefined} {...props} />;
}
