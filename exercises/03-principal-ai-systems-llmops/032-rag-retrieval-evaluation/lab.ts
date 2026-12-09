import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  k: number;
  minimum: number;
  queries: { cohort: string; relevant: string[]; ranking: string[] }[];
};
export function run(i: Input) {
  integer(i.k, "k", 1);
  const groups = new Map<string, number[]>();
  for (const q of i.queries) {
    ensure(q.relevant.length > 0, "No relevance labels");
    const relevant = new Set(q.relevant);
    const found = new Set(
      q.ranking.slice(0, i.k).filter((id) => relevant.has(id)),
    ).size;
    const group = groups.get(q.cohort) ?? [];
    group.push(found / relevant.size);
    groups.set(q.cohort, group);
  }
  const recall = Object.fromEntries(
    [...groups].map(([c, v]) => [c, v.reduce((a, b) => a + b, 0) / v.length]),
  );
  return {
    recall,
    pass: groups.size > 0 && Object.values(recall).every((r) => r >= i.minimum),
  };
}
