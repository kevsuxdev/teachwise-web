import { BaseIcon, type IconProps } from "@/components/icons/base.icon";

export function SidebarIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="M8 4v12" />
      <path
        d="m13.5 8-2 2 2 2"
        className="origin-center transition-[scale] duration-250 ease-out [transform-box:fill-box] motion-reduce:transition-none collapsed:-scale-x-100"
      />
    </BaseIcon>
  );
}
