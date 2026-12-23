import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink({
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`rounded-sm font-medium text-link underline underline-offset-4 hover:text-foreground ${className}`}
      {...props}
    />
  );
}
