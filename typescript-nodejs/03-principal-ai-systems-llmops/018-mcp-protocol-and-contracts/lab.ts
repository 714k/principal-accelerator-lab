export type Input = { request: unknown; version: 1 | 2 };
export function run(i: Input) {
  const r = i.request as Record<string, unknown> | null;
  if (
    !r ||
    typeof r !== "object" ||
    r.jsonrpc !== "2.0" ||
    r.method !== "tools/call" ||
    !(typeof r.id === "string" || typeof r.id === "number")
  )
    return "reject:envelope";
  const p = r.params as
    | { name?: unknown; arguments?: Record<string, unknown> }
    | undefined;
  const args = p?.arguments;
  const key = i.version === 1 ? "query" : "text";
  if (
    p?.name !== "search" ||
    !args ||
    Array.isArray(args) ||
    typeof args[key] !== "string" ||
    Object.keys(args).some((k) => k !== key)
  )
    return "reject:arguments";
  return "accepted";
}
