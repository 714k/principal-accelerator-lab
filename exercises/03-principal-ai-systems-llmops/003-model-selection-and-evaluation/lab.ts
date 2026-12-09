import {
  integer,
  ratio,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  cohorts: { name: string; correct: number; total: number }[];
  minimum: number;
  cost: number;
  budget: number;
};
export function run(i: Input) {
  ratio(i.minimum, "quality");
  ensure(i.cohorts.length > 0, "No cohorts");
  const failed = i.cohorts
    .filter((c) => {
      integer(c.total, "samples", 1);
      integer(c.correct, "correct");
      ensure(c.correct <= c.total, "Bad labels");
      return c.correct / c.total < i.minimum;
    })
    .map((c) => c.name);
  return { failed, select: !failed.length && i.cost <= i.budget };
}
