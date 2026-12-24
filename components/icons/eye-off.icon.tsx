import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function EyeOffIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 4.95A7.6 7.6 0 0 1 10 4.75c5 0 7.75 5.25 7.75 5.25a14 14 0 0 1-2 2.65" />
      <path d="M5.25 6.2A13.3 13.3 0 0 0 2.25 10S5 15.25 10 15.25c1.5 0 2.8-.47 3.9-1.12" />
      <path d="M8.4 8.4a2.25 2.25 0 0 0 3.2 3.2" />
      <path d="m3.25 3.25 13.5 13.5" />
    </BaseIcon>
  );
}
