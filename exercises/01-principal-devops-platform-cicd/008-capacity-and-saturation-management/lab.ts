export type Demand = {
  service: string;
  requested: number;
  reservation: number;
  limit: number;
};
export type Allocation = { service: string; granted: number; deferred: number };
export function allocate(capacity: number, demands: Demand[]): Allocation[] {
  if (!Number.isInteger(capacity) || capacity < 0)
    throw new Error("Invalid capacity");
  if (new Set(demands.map((d) => d.service)).size !== demands.length)
    throw new Error("Duplicate service");
  if (
    demands.some(
      (d) =>
        !d.service ||
        [d.requested, d.reservation, d.limit].some(
          (n) => !Number.isInteger(n) || n < 0,
        ) ||
        d.reservation > d.limit,
    )
  ) {
    throw new Error("Invalid demand");
  }
  if (demands.reduce((sum, d) => sum + d.reservation, 0) > capacity)
    throw new Error("Overcommitted reservations");
  const grants = demands.map((d) => Math.min(d.requested, d.reservation));
  let remaining = capacity - grants.reduce((sum, n) => sum + n, 0);
  // Distribute spare capacity in stable input order, one unit per consumer per round.
  while (remaining > 0) {
    let progress = false;
    for (let i = 0; i < demands.length && remaining > 0; i++) {
      const demand = demands[i]!;
      if (grants[i]! < Math.min(demand.requested, demand.limit)) {
        grants[i] = grants[i]! + 1;
        remaining--;
        progress = true;
      }
    }
    if (!progress) break;
  }
  return demands.map((d, i) => ({
    service: d.service,
    granted: grants[i]!,
    deferred: d.requested - grants[i]!,
  }));
}
