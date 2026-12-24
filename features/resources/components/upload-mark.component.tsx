import { AlertIcon } from "@/components/icons/alert.icon";
import { CheckIcon } from "@/components/icons/check.icon";
import { UploadIcon } from "@/components/icons/upload.icon";

const MARKS = {
  uploading: {
    Icon: UploadIcon,
    tileClassName: "bg-surface text-link",
    iconClassName: "motion-safe:[&>g]:animate-lift",
  },
  done: {
    Icon: CheckIcon,
    tileClassName: "bg-success-surface text-success",
    iconClassName: "motion-safe:*:animate-draw",
  },
  failed: {
    Icon: AlertIcon,
    tileClassName: "bg-danger-surface text-danger",
    iconClassName: "",
  },
};

export function UploadMark({ status }: { status: keyof typeof MARKS }) {
  const { Icon, tileClassName, iconClassName } = MARKS[status];

  return (
    <span
      className={`hidden size-12 shrink-0 place-items-center rounded-xl min-[22.5rem]:grid transition-colors duration-300 ${tileClassName}`}
    >
      <Icon key={status} className={`size-7 ${iconClassName}`} />
    </span>
  );
}
