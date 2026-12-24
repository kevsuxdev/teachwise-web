import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { Button } from "@/components/ui/button.component";
import {
  WIDGET_TITLES,
  type Widget,
} from "@/features/dashboard/types/widget.type";

type WidgetOptionProps = {
  widget: Widget;
  isFirst: boolean;
  isLast: boolean;
  onToggle: () => void;
  onMoveUp: (button: HTMLButtonElement) => void;
  onMoveDown: (button: HTMLButtonElement) => void;
};

export function WidgetOption({
  widget: { name, isVisible },
  isFirst,
  isLast,
  onToggle,
  onMoveUp,
  onMoveDown,
}: WidgetOptionProps) {
  const title = WIDGET_TITLES[name];

  return (
    <li className="flex items-center justify-between gap-4 py-2 pr-2 pl-5 sm:pr-3 sm:pl-6">
      <input type="hidden" name="widget" value={name} />
      <label className="flex min-h-11 grow items-center gap-3 font-medium">
        <input
          type="checkbox"
          name="visible"
          value={name}
          checked={isVisible}
          onChange={onToggle}
          className="size-5 shrink-0"
        />
        {title}
      </label>
      <div className="flex">
        <Button
          variant="quiet"
          aria-label={`Move ${title} up`}
          aria-disabled={isFirst}
          className="aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          onClick={(event) => onMoveUp(event.currentTarget)}
        >
          <ChevronDownIcon className="size-5 rotate-180" />
        </Button>
        <Button
          variant="quiet"
          aria-label={`Move ${title} down`}
          aria-disabled={isLast}
          className="aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          onClick={(event) => onMoveDown(event.currentTarget)}
        >
          <ChevronDownIcon className="size-5" />
        </Button>
      </div>
    </li>
  );
}
