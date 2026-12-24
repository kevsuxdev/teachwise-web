import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function UploadIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 12.5v-9M6.5 6.75 10 3.25l3.5 3.5" />
      <path d="M3.5 13.5v1c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2v-1" />
    </BaseIcon>
  );
}
