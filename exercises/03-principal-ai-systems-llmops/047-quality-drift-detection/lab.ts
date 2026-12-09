import { requireCondition as ensure, finite } from "../../shared/validation.ts";
export type Input = {
  baseline: Record<string, number>;
  current: Record<string, number>;
  quality: { cohort: string; before: number; after: number }[];
  maxDrop: number;
};
export function run(i: Input) {
  const sum = (r: Record<string, number>) =>
    Object.values(r).reduce((a, b) => {
      finite(b, "cohort count");
      return a + b;
    }, 0);
  const a = sum(i.baseline),
    b = sum(i.current);
  ensure(a > 0 && b > 0, "Empty distribution");
  const keys = new Set([...Object.keys(i.baseline), ...Object.keys(i.current)]);
  const tv =
    [...keys].reduce(
      (s, k) =>
        s + Math.abs((i.baseline[k] ?? 0) / a - (i.current[k] ?? 0) / b),
      0,
    ) / 2;
  return {
    totalVariation: Number(tv.toFixed(6)),
    regressions: i.quality
      .filter((q) => q.before - q.after > i.maxDrop + 1e-12)
      .map((q) => q.cohort),
  };
}
