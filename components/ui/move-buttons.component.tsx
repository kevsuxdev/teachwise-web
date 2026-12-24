import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { Button } from "@/components/ui/button.component";

type MoveButtonsProps = {
  title: string;
  isFirst: boolean;
  isLast: boolean;
  onMoveUp: (button: HTMLButtonElement) => void;
  onMoveDown: (button: HTMLButtonElement) => void;
};

export function MoveButtons({
  title,
  isFirst,
  isLast,
  onMoveUp,
  onMoveDown,
}: MoveButtonsProps) {
  return (
    <>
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
    </>
  );
}
