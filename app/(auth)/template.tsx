import type { ReactNode } from "react";

export default function AuthTemplate({ children }: { children: ReactNode }) {
  return <div className="w-full motion-safe:animate-rise">{children}</div>;
}
