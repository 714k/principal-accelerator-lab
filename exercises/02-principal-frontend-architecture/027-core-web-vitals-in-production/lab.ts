import { percentile } from "../../shared/validation.ts";
export type Input = { cohorts: Record<string, number[]>; budget: number };
export function run(i: Input) {
  const cohorts = Object.entries(i.cohorts).map(([name, values]) => ({
    name,
    p75: percentile(values, 0.75),
  }));
  return {
    globalP75: percentile(Object.values(i.cohorts).flat(), 0.75),
    cohorts,
    pass: cohorts.every((c) => c.p75 <= i.budget),
  };
}
