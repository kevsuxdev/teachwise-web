type ChartTableProps = { headers: string[]; rows: string[][] };

export function ChartTable({ headers, rows }: ChartTableProps) {
  return (
    <details className="mt-4 text-sm print:hidden">
      <summary className="w-fit cursor-pointer rounded-sm py-1 font-medium text-link">
        Show as a table
      </summary>
      <table className="mt-2 w-full">
        <thead className="border-b border-border text-muted">
          <tr>
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`py-2 align-bottom font-medium ${index === 0 ? "text-left" : "pl-3 text-right"}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([title, ...values], rowIndex) => (
            <tr key={rowIndex}>
              <th
                scope="row"
                className="py-2 text-left font-normal break-words"
              >
                {title}
              </th>
              {values.map((value, index) => (
                <td key={index} className="py-2 pl-3 text-right tabular-nums">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
