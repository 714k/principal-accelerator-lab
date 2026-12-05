export type Input = {
  trusted: string[];
  scopes: string[];
  tools: { server: string; name: string; scope: string }[];
};
export function run(i: Input) {
  return i.tools
    .filter((t) => i.trusted.includes(t.server) && i.scopes.includes(t.scope))
    .map((t) => ({
      identity: JSON.stringify([t.server, t.name]),
      scope: t.scope,
    }));
}
