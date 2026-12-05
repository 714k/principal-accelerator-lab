import { finite } from "../../shared/validation.ts";
export type Input = {
  lexical: string[];
  semantic: string[];
  lexicalWeight: number;
  semanticWeight: number;
  k: number;
};
export function run(i: Input) {
  [i.lexicalWeight, i.semanticWeight, i.k].forEach((n) =>
    finite(n, "fusion parameter"),
  );
  const scores = new Map<string, number>();
  for (const [ranking, weight] of [
    [i.lexical, i.lexicalWeight],
    [i.semantic, i.semanticWeight],
  ] as const) {
    [...new Set(ranking)].forEach((id, index) =>
      scores.set(id, (scores.get(id) ?? 0) + weight / (i.k + index + 1)),
    );
  }
  return [...scores]
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
    .map(([id, score]) => ({ id, score: Number(score.toFixed(6)) }));
}
