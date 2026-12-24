import "server-only";
import { cache } from "react";
import {
  compareClasses,
  isActive,
} from "@/features/classes/services/class-group.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getToday } from "@/lib/today";

const MAX_CLASSES = 8;

export const getNavClasses = cache(async () => {
  const [{ items }, today] = await Promise.all([getClasses(), getToday()]);

  return items
    .filter((item) => isActive(item, today))
    .toSorted(compareClasses)
    .slice(0, MAX_CLASSES);
});
