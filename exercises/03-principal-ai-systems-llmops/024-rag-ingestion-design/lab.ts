import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { json: string };
export function run(i: Input) {
  const rows: unknown = JSON.parse(i.json);
  ensure(Array.isArray(rows), "Expected source array");
  const records = new Map<string, string>();
  for (const row of rows) {
    ensure(
      row &&
        typeof row.id === "string" &&
        row.id.length > 0 &&
        typeof row.text === "string" &&
        row.text.trim().length > 0,
      "Invalid source record",
    );
    const text = row.text.trim();
    ensure(
      !records.has(row.id) || records.get(row.id) === text,
      "Conflicting source ID",
    );
    records.set(row.id, text);
  }
  return [...records].map(([id, text]) => ({ id, text }));
}
