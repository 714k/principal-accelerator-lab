import {
  integer,
  ratio,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  floor: number;
  target: number;
  cohorts: { name: string; good: number; total: number }[];
};
export function run(i: Input) {
  integer(i.floor, "sample floor", 1);
  ratio(i.target, "target");
  ensure(i.cohorts.length > 0, "No cohorts");
  for (const c of i.cohorts) {
    integer(c.total, "total");
    integer(c.good, "good");
    ensure(c.good <= c.total, "Invalid counts");
  }
  const failed = i.cohorts
    .filter((c) => c.total >= i.floor && c.good / c.total < i.target)
    .map((c) => c.name);
  return {
    decision: failed.length
      ? "rollback"
      : i.cohorts.some((c) => c.total < i.floor)
        ? "hold"
        : "promote",
    failed,
  };
}
