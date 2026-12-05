export type Input = {
  desired: Record<string, number>;
  live: Record<string, number>;
  sourceAvailable: boolean;
};
export function run(i: Input) {
  const drift = [
    ...new Set([...Object.keys(i.desired), ...Object.keys(i.live)]),
  ]
    .filter((k) => i.desired[k] !== i.live[k])
    .sort();
  return {
    drift,
    state: { ...(i.sourceAvailable ? i.desired : i.live) },
    action: !i.sourceAvailable
      ? "hold"
      : drift.length
        ? "reconcile"
        : "unchanged",
  };
}
