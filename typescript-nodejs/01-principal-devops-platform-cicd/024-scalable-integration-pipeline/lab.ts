import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  dependencies: Record<string, string[]>;
  changed: string[];
};
export function run(i: Input) {
  const keys = Object.keys(i.dependencies);
  ensure(
    i.changed.every((k) => keys.includes(k)),
    "Unknown changed package",
  );
  ensure(
    Object.values(i.dependencies)
      .flat()
      .every((k) => keys.includes(k)),
    "Missing dependency",
  );
  const affected = new Set(i.changed);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [name, deps] of Object.entries(i.dependencies))
      if (!affected.has(name) && deps.some((d) => affected.has(d))) {
        affected.add(name);
        changed = true;
      }
  }
  return [...affected].sort();
}
