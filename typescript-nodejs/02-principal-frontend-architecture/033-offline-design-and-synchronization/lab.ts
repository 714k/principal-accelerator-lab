export type Input = {
  revision: number;
  fields: Record<string, string>;
  fieldVersions: Record<string, number>;
  patches: { base: number; changes: Record<string, string> }[];
};
export function run(i: Input) {
  let revision = i.revision;
  const fields = { ...i.fields },
    versions = { ...i.fieldVersions };
  const conflicts: string[] = [];
  for (const p of i.patches) {
    const keys = Object.keys(p.changes);
    const stale = keys.filter((k) => (versions[k] ?? 0) > p.base);
    if (stale.length) {
      conflicts.push(...stale);
      continue;
    }
    revision++;
    for (const k of keys) {
      fields[k] = p.changes[k]!;
      versions[k] = revision;
    }
  }
  return { revision, fields, conflicts };
}
