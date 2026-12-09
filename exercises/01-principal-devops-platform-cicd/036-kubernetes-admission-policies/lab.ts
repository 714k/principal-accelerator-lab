export type Input = {
  reachable: boolean;
  failurePolicy: "Fail" | "Ignore";
  limits: null | { cpu: number; memory: number };
};
export function run(i: Input) {
  if (!i.reachable)
    return {
      allowed: i.failurePolicy === "Ignore",
      reason: "transport-failure",
    };
  const allowed =
    !!i.limits &&
    Number.isFinite(i.limits.cpu) &&
    i.limits.cpu > 0 &&
    Number.isFinite(i.limits.memory) &&
    i.limits.memory > 0;
  return { allowed, reason: allowed ? "policy-pass" : "missing-limits" };
}
