import {
  integer,
  ratio,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  target: number;
  routes: { route: string; good: number; total: number }[];
};
export function run(input: Input) {
  ratio(input.target, "target");
  ensure(input.routes.length > 0, "No routes");
  const routes = input.routes.map((r) => {
    integer(r.total, "total", 1);
    integer(r.good, "good");
    ensure(r.good <= r.total, "Invalid counts");
    return {
      route: r.route,
      sli: r.good / r.total,
      meets: r.good / r.total >= input.target,
    };
  });
  const total = input.routes.reduce((s, r) => s + r.total, 0);
  return {
    aggregate: input.routes.reduce((s, r) => s + r.good, 0) / total,
    routes,
    release: routes.every((r) => r.meets),
  };
}
