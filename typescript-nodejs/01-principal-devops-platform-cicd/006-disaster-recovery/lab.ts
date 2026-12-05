import { createHash } from "node:crypto";
export type RecordRow = {
  id: string;
  service: "checkout" | "billing";
  value: number;
};
export type Backup = { payload: string; sha256: string; createdAt: number };
const checksum = (text: string): string =>
  createHash("sha256").update(text).digest("hex");
export function backup(records: RecordRow[], now: number): Backup {
  if (!Number.isFinite(now) || now < 0) throw new Error("Invalid clock");
  const payload = JSON.stringify(records);
  return { payload, sha256: checksum(payload), createdAt: now };
}
export function restore(
  snapshot: Backup,
  now: number,
  maxAgeMs: number,
): RecordRow[] {
  if (
    ![now, maxAgeMs, snapshot.createdAt].every(Number.isFinite) ||
    maxAgeMs < 0 ||
    snapshot.createdAt < 0 ||
    now < snapshot.createdAt ||
    now - snapshot.createdAt > maxAgeMs
  )
    throw new Error("Recovery point outside budget");
  if (checksum(snapshot.payload) !== snapshot.sha256)
    throw new Error("Checksum mismatch");
  const value: unknown = JSON.parse(snapshot.payload);
  if (
    !Array.isArray(value) ||
    !value.every(
      (row) =>
        row &&
        typeof row.id === "string" &&
        row.id.length > 0 &&
        ["checkout", "billing"].includes(row.service) &&
        typeof row.value === "number" &&
        Number.isFinite(row.value),
    )
  ) {
    throw new Error("Invalid backup records");
  }
  if (new Set(value.map((row) => row.id)).size !== value.length)
    throw new Error("Duplicate IDs");
  return value as RecordRow[];
}
export function startupOrder(dependencies: Record<string, string[]>): string[] {
  const order: string[] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const visit = (service: string): void => {
    if (!Object.hasOwn(dependencies, service))
      throw new Error(`Missing dependency: ${service}`);
    if (visiting.has(service)) throw new Error("Dependency cycle");
    if (visited.has(service)) return;
    visiting.add(service);
    for (const dependency of dependencies[service]!) visit(dependency);
    visiting.delete(service);
    visited.add(service);
    order.push(service);
  };
  Object.keys(dependencies).sort().forEach(visit);
  return order;
}
