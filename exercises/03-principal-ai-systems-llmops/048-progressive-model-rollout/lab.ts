import { ratio } from "../../shared/validation.ts";
export type Input = {
  cohorts: { name: string; grounded: number }[];
  minimum: number;
  cost: number;
  budget: number;
  latency: number;
  latencyBudget: number;
};
export function run(i: Input) {
  ratio(i.minimum, "grounding floor");
  const failed = i.cohorts
    .filter((c) => {
      ratio(c.grounded, "grounding rate");
      return c.grounded < i.minimum;
    })
    .map((c) => c.name);
  return {
    decision:
      i.cohorts.length > 0 &&
      !failed.length &&
      i.cost <= i.budget &&
      i.latency <= i.latencyBudget
        ? "promote"
        : "rollback",
    failed,
  };
}
