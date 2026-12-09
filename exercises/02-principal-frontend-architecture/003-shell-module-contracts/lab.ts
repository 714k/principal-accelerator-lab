export type Input = { event: unknown };
export function run(i: Input) {
  const e = i.event as Record<string, unknown> | null;
  if (
    !e ||
    typeof e !== "object" ||
    Array.isArray(e) ||
    e.version !== 1 ||
    e.type !== "navigate" ||
    typeof e.path !== "string" ||
    !e.path.startsWith("/") ||
    e.path.startsWith("//")
  )
    return { accepted: false, path: null };
  return { accepted: true, path: e.path };
}
