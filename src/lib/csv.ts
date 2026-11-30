const cell = (value: unknown) => {
  const text = value === undefined ? '' : String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

/** One row per record, with just the columns asked for */
export const csv = (columns: readonly string[], records: object[]) =>
  [columns, ...records.map((record) => columns.map((column) => record[column as keyof object]))]
    .map((row) => row.map(cell).join(','))
    .join('\n') + '\n';
