export type AcademicPeriod = {
  id: string;
  name: string;
  startsOn: string;
  endsOn: string;
};

export type AcademicPeriodWithUsage = AcademicPeriod & { classCount: number };
