import {
  integer,
  ratio,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  target: number;
  floor: number;
  routes: { name: string; good: number; total: number }[];
};
export function run(i: Input) {
  ratio(i.target, "target");
  integer(i.floor, "sample floor", 1);
  ensure(i.routes.length > 0, "No routes");
  i.routes.forEach((r) => {
    integer(r.total, "total");
    integer(r.good, "good");
    ensure(r.good <= r.total, "Bad counts");
  });
  if (i.routes.some((r) => r.total < i.floor)) return "hold";
  return i.routes.every((r) => r.good / r.total >= i.target)
    ? "promote"
    : "rollback";
}
