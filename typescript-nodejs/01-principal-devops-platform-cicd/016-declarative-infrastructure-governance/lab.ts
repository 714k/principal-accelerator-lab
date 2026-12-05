import { integer } from "../../shared/validation.ts";
export type Input = {
  desired: Record<string, number>;
  live: Record<string, number>;
  approved: boolean;
};
export function run(i: Input) {
  Object.values(i.desired).forEach((n) => integer(n, "replicas", 1));
  const drift = [
    ...new Set([...Object.keys(i.desired), ...Object.keys(i.live)]),
  ]
    .filter((k) => i.desired[k] !== i.live[k])
    .sort();
  return {
    drift,
    state: { ...(i.approved ? i.desired : i.live) },
    action: drift.length ? (i.approved ? "reconcile" : "review") : "unchanged",
  };
}
