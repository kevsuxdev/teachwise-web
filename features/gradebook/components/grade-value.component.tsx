type GradeValueProps = { grade: number | null; isComplete?: boolean };

export function GradeValue({ grade, isComplete = true }: GradeValueProps) {
  if (grade === null) {
    return (
      <span className="text-muted">
        <span aria-hidden>–</span>
        <span className="sr-only">No grade yet</span>
      </span>
    );
  }

  return (
    <span className="whitespace-nowrap print:whitespace-normal">
      {grade}%
      {!isComplete && (
        <span className="text-xs font-normal text-muted"> so far</span>
      )}
    </span>
  );
}
