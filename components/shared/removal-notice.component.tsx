"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const RemovalNoticeContext = createContext<(name: string) => void>(() => {});

export function useRemovalNotice(): (name: string) => void {
  return useContext(RemovalNoticeContext);
}

export function RemovalNotice({ children }: { children: ReactNode }) {
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const [removed, setRemoved] = useState<{ name: string } | null>(null);
  const [announce] = useState(() => (name: string) => setRemoved({ name }));

  useEffect(() => {
    if (removed) {
      noticeRef.current?.focus({ preventScroll: true });
    }
  }, [removed]);

  return (
    <RemovalNoticeContext value={announce}>
      <p ref={noticeRef} tabIndex={-1} className="sr-only">
        {removed && `${removed.name} was deleted.`}
      </p>
      {children}
    </RemovalNoticeContext>
  );
}
