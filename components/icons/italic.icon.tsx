import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function ItalicIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8.5 4.5h5.5M6 15.5h5.5M11.5 4.5l-3 11" />
    </BaseIcon>
  );
}
