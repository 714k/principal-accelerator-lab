import { ratio } from "../../shared/validation.ts";
export type Input = {
  clickLift: number;
  cohorts: { name: string; baseline: number; candidate: number }[];
  maxDrop: number;
};
export function run(i: Input) {
  ratio(i.maxDrop, "allowed drop");
  const failed = i.cohorts
    .filter((c) => {
      ratio(c.baseline, "baseline");
      ratio(c.candidate, "candidate");
      return c.baseline - c.candidate > i.maxDrop + 1e-12;
    })
    .map((c) => c.name);
  return {
    failed,
    promote: i.cohorts.length > 0 && i.clickLift > 0 && !failed.length,
  };
}
