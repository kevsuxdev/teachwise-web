export function describeResult(
  grade: number | null,
  passingGrade: number,
): string | null {
  if (grade === null) {
    return null;
  }

  return grade >= passingGrade ? "Passed" : "Not passed";
}
