import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function UploadIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.5 12.75v2.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-2.5" />
      <g>
        <path d="M10 12.5V3.75" />
        <path d="M6.75 7 10 3.75 13.25 7" />
      </g>
    </BaseIcon>
  );
}
