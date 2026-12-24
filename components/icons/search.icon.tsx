import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SearchIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="9" cy="9" r="5.25" />
      <path d="m13 13 3.5 3.5" />
    </BaseIcon>
  );
}
