import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function DashboardIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="3" width="6" height="7.5" rx="1.5" />
      <rect x="11" y="3" width="6" height="4.5" rx="1.5" />
      <rect x="3" y="12.5" width="6" height="4.5" rx="1.5" />
      <rect x="11" y="9.5" width="6" height="7.5" rx="1.5" />
    </BaseIcon>
  );
}
