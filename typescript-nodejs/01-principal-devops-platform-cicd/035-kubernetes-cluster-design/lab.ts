import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  nodes: string[];
  replicas: Record<string, number>;
  failed: string[];
};
export function run(i: Input) {
  ensure(new Set(i.nodes).size === i.nodes.length, "Duplicate nodes");
  const placement = Object.entries(i.replicas).map(([service, count]) => {
    integer(count, "replicas", 1);
    ensure(count <= i.nodes.length, "Insufficient distinct nodes");
    return { service, nodes: i.nodes.slice(0, count) };
  });
  return placement.map((p) => ({
    service: p.service,
    survivors: p.nodes.filter((n) => !i.failed.includes(n)).length,
  }));
}
