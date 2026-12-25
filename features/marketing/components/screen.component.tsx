import Image from "next/image";
import {
  getScreen,
  type ScreenName,
} from "@/features/marketing/services/screens.service";

const WIDTHS = {
  desktop: "w-full max-sm:w-150 max-sm:max-w-none",
  portrait: "w-full",
};

const ENTRANCES = {
  desktop: "duration-700 waiting:translate-y-6 waiting:opacity-0",
  portrait: "duration-800 waiting:translate-y-full",
};

type ScreenProps = {
  name: ScreenName;
  alt: string;
  shape?: keyof typeof WIDTHS;
  className?: string;
};

export function Screen({
  name,
  alt,
  shape = "desktop",
  className = "",
}: ScreenProps) {
  const { light, dark } = getScreen(name);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-border transition-[opacity,translate] ease-arrive waiting:transition-none ${ENTRANCES[shape]} ${className}`}
    >
      <Image
        src={light}
        alt={alt}
        unoptimized
        className={`${WIDTHS[shape]} ${dark ? "dark:hidden" : ""}`}
      />
      {dark && (
        <Image
          src={dark}
          alt={alt}
          unoptimized
          className={`hidden dark:block ${WIDTHS[shape]}`}
        />
      )}
    </div>
  );
}
