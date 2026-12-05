export type Input = {
  requests: {
    team: string;
    permissions: string[];
    revision: number;
    query: string;
    answer: string;
  }[];
};
export function run(i: Input) {
  const cache = new Map<string, string>();
  return i.requests.map((r) => {
    const key = JSON.stringify([
      r.team,
      [...new Set(r.permissions)].sort(),
      r.revision,
      r.query.trim().toLowerCase(),
    ]);
    const hit = cache.has(key);
    if (!hit) cache.set(key, r.answer);
    return { hit, answer: cache.get(key)! };
  });
}
