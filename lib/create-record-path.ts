export function createRecordPath(path: string, classId?: string): string {
  return classId ? `${path}?classId=${classId}` : path;
}
