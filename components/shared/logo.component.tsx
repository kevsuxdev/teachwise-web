import Image from "next/image";

type LogoProps = { className?: string; isReversed?: boolean };

export function Logo({ className = "", isReversed = false }: LogoProps) {
  if (isReversed) {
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
