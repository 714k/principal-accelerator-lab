export type Input = {
  requests: { user: string; path: string; revision: number; body: string }[];
};
export function run(i: Input) {
  const cache = new Map<string, string>();
  return i.requests.map((r) => {
    const key = JSON.stringify([r.user, r.path, r.revision]);
    const hit = cache.has(key);
    if (!hit) cache.set(key, r.body);
    return { hit, body: cache.get(key)! };
  });
}
