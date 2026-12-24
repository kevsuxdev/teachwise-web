export type Subject = { id: string; name: string; code: string | null };

export type SubjectWithUsage = Subject & { classCount: number };
