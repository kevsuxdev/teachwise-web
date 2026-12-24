import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function DownloadIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 3.25v9M6.5 9l3.5 3.5L13.5 9" />
      <path d="M3.5 13.5v1c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2v-1" />
    </BaseIcon>
  );
}
