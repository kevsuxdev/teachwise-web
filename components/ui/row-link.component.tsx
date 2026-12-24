import Link from "next/link";
import type { ComponentProps } from "react";

export function RowLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      className="after:absolute after:inset-0 focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-link"
      {...props}
    />
  );
}
