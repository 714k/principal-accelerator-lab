export type Input = {
  revoked: string[];
  dependencies: Record<string, string[]>;
};
export function run(i: Input) {
  const invalid = new Set(i.revoked);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [artifact, sources] of Object.entries(i.dependencies))
      if (!invalid.has(artifact) && sources.some((s) => invalid.has(s))) {
        invalid.add(artifact);
        changed = true;
      }
  }
  return {
    invalidated: [...invalid].sort(),
    usable: Object.keys(i.dependencies)
      .filter((k) => !invalid.has(k))
      .sort(),
  };
}
