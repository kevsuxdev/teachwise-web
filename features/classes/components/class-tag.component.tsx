import { ColorMark } from "@/components/ui/color-mark.component";
import { getClassTones } from "@/features/classes/services/class-tone.service";
import type { ClassSummary } from "@/features/classes/types/class.type";

export async function ClassTag({ id, name, section }: ClassSummary) {
  const tones = await getClassTones();

  return (
    <span className="inline-flex max-w-full items-baseline gap-2">
      <ColorMark toneClassName={tones.get(id)} />
      <span className="min-w-0 break-words">
        {name}
        {section && (
          <>
            , <span className="inline-block max-w-full">{section}</span>
          </>
        )}
      </span>
    </span>
  );
}
