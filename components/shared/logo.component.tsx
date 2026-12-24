import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <>
      <Image
        src="/teachwise-horizontal.svg"
        alt="Teachwise"
        width={144}
        height={26}
        preload
        className={`dark:hidden ${className}`}
      />
      <Image
        src="/teachwise-horizontal-reversed.svg"
        alt="Teachwise"
        width={144}
        height={26}
        loading="eager"
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}
