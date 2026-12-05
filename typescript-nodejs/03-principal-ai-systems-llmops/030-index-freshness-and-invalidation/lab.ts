export type Input = {
  index: string[];
  cache: { key: string; sources: string[] }[];
  deleted: string[];
};
export function run(i: Input) {
  const dead = new Set(i.deleted);
  return {
    index: i.index.filter((id) => !dead.has(id)),
    cache: i.cache
      .filter((c) => c.sources.every((id) => !dead.has(id)))
      .map((c) => c.key),
    invalidated: i.cache
      .filter((c) => c.sources.some((id) => dead.has(id)))
      .map((c) => c.key),
  };
}
