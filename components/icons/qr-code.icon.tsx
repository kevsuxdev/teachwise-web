import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function QrCodeIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.25" y="3.25" width="5" height="5" rx="1" />
      <rect x="11.75" y="3.25" width="5" height="5" rx="1" />
      <rect x="3.25" y="11.75" width="5" height="5" rx="1" />
      <path d="M11.75 11.75h2v2M16.75 11.75v2.5h-2v2.5M11.75 16.75v-.5" />
    </BaseIcon>
  );
}
