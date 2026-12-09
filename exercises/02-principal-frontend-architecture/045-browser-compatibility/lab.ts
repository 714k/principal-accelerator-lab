import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { native: boolean; value: unknown; date: boolean };
export function run(i: Input) {
  const source = i.date ? new Date("2025-01-01T00:00:00Z") : i.value;
  ensure(i.native || !i.date, "Fallback only supports JSON data");
  const cloned = i.native
    ? structuredClone(source)
    : JSON.parse(JSON.stringify(source));
  return {
    result: cloned instanceof Date ? cloned.toISOString() : cloned,
    independent:
      typeof source !== "object" || source === null || cloned !== source,
  };
}
