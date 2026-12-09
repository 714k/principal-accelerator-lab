import { integer } from "../../shared/validation.ts";
export type Input = {
  allowed: string[];
  labels: Record<string, string>[];
  budget: number;
};
export function run(i: Input) {
  integer(i.budget, "series budget");
  const key = (r: Record<string, string>) =>
    JSON.stringify(Object.entries(r).sort(([a], [b]) => a.localeCompare(b)));
  const raw = new Set(i.labels.map(key)).size;
  const filtered = i.labels.map((r) =>
    Object.fromEntries(
      Object.entries(r).filter(([k]) => i.allowed.includes(k)),
    ),
  );
  const series = new Set(filtered.map(key)).size;
  return { raw, series, withinBudget: series <= i.budget };
}
