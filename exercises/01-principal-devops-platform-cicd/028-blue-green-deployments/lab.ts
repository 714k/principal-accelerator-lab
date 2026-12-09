import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  rows: { id: string; value: number }[];
  greenWrites: { id: string; value: number }[];
  greenHealthy: boolean;
  schema: "expanded" | "contracted";
};
export function run(i: Input) {
  ensure(
    i.schema === "expanded" || i.greenHealthy,
    "Blue cannot read contracted schema",
  );
  const rows = new Map(i.rows.map((r) => [r.id, { ...r }]));
  for (const r of i.greenWrites) rows.set(r.id, { ...r });
  return {
    route: i.greenHealthy ? "green" : "blue",
    rows: [...rows.values()].sort((a, b) => a.id.localeCompare(b.id)),
  };
}
