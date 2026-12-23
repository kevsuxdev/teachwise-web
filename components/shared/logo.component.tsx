import Image from "next/image";

/** White logo, for Luminous Blue (`bg-panel`) and other dark backgrounds. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/teachwise-horizontal-reversed.svg"
      alt="Teachwise"
      width={144}
      height={26}
      preload
      className={className}
    />
  );
}
