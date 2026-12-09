export type Input = {
  cached: { revision: number; content: string } | null;
  authoritative: { revision: number; content: string };
  available: boolean;
};
export function run(i: Input) {
  if (!i.available)
    return { state: "unverified", content: null, refresh: false };
  const refresh = i.cached?.revision !== i.authoritative.revision;
  return {
    state: "verified",
    content: refresh ? i.authoritative.content : i.cached!.content,
    refresh,
  };
}
