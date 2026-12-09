import { integer } from "../../shared/validation.ts";
export type Input = {
  rows: { id: number; created: number }[];
  snapshot: number;
  after: number;
  limit: number;
  selected: number;
};
export function run(i: Input) {
  integer(i.limit, "page limit", 1);
  const visible = i.rows
    .filter((r) => r.created <= i.snapshot)
    .sort((a, b) => a.id - b.id);
  const page = visible.filter((r) => r.id > i.after).slice(0, i.limit);
  return {
    ids: page.map((r) => r.id),
    next: page.at(-1)?.id ?? null,
    selectionExists: visible.some((r) => r.id === i.selected),
  };
}
