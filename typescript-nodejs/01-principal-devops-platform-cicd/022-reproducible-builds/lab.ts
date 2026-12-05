import { createHash } from "node:crypto";
import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  source: string;
  dependencies: Record<string, string>;
  lock: Record<string, string>;
};
export function run(i: Input) {
  const entries = Object.entries(i.dependencies).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  ensure(
    entries.length === Object.keys(i.lock).length &&
      entries.every(([k, v]) => Object.hasOwn(i.lock, k) && i.lock[k] === v),
    "Dependency drift",
  );
  const bytes = JSON.stringify([i.source, entries]);
  const reordered = JSON.stringify([
    i.source,
    Object.entries(Object.fromEntries([...entries].reverse())).sort(
      ([a], [b]) => a.localeCompare(b),
    ),
  ]);
  const hash = (s: string) => createHash("sha256").update(s).digest("hex");
  return {
    reproducible: hash(bytes) === hash(reordered),
    dependencyCount: entries.length,
    bytes: Buffer.byteLength(bytes),
  };
}
