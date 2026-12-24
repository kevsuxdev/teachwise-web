import { formatCount } from "@/lib/format-count";

export function ResourceWarning({ useCount }: { useCount: number }) {
  if (useCount === 0) {
    return "This file will be deleted for good. This can’t be undone.";
  }

  return (
    <>
      <strong className="mb-2 block font-semibold text-danger">
        This file is used in {formatCount(useCount, "place")}.
      </strong>
      It will be removed from there and deleted for good. This can’t be undone.
    </>
  );
}
