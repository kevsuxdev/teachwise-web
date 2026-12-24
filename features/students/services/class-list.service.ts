type StudentColumn =
  "firstName" | "middleName" | "lastName" | "studentNumber" | "fullName";

export type ClassListRow = {
  line: number;
  firstName: string;
  middleName: string;
  lastName: string;
  studentNumber: string;
};

const COLUMN_NAMES: Record<StudentColumn, string[]> = {
  firstName: ["firstname", "givenname", "first", "given"],
  middleName: ["middlename", "middleinitial", "middle", "mi"],
  lastName: ["lastname", "surname", "familyname", "last"],
  studentNumber: [
    "studentnumber",
    "studentno",
    "studentid",
    "idnumber",
    "idno",
    "id",
    "lrn",
    "number",
  ],
  fullName: ["name", "fullname", "studentname", "student", "students"],
};

export function readClassList([header = [], ...rows]: string[][]):
  ClassListRow[] | undefined {
  const columns = header.map(findColumn);
  const hasNames =
    columns.includes("fullName") ||
    (columns.includes("firstName") && columns.includes("lastName"));

  if (!hasNames) {
    return undefined;
  }

  return rows.flatMap((cells, index) =>
    cells.some(Boolean) ? [readRow(cells, columns, index + 2)] : [],
  );
}

function readRow(
  cells: string[],
  columns: (StudentColumn | undefined)[],
  line: number,
): ClassListRow {
  const read = (column: StudentColumn) => cells[columns.indexOf(column)] ?? "";
  const [lastName = "", ...firstNames] = read("fullName").split(",");

  return {
    line,
    firstName: read("firstName") || firstNames.join(",").trim(),
    middleName: read("middleName"),
    lastName: read("lastName") || lastName.trim(),
    studentNumber: read("studentNumber"),
  };
}

function findColumn(title: string): StudentColumn | undefined {
  const key = title.toLowerCase().replace(/[^a-z]/g, "");
  const columns = Object.keys(COLUMN_NAMES) as StudentColumn[];

  return columns.find((column) => COLUMN_NAMES[column].includes(key));
}
