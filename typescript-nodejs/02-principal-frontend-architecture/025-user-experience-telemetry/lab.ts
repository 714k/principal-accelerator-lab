export type Input = { event: Record<string, unknown> };
export function run(i: Input) {
  const e = i.event;
  const names = ["checkout.completed", "billing.completed"];
  const fields = ["name", "version", "trace", "duration"];
  if (
    e.version !== 1 ||
    typeof e.name !== "string" ||
    !names.includes(e.name) ||
    typeof e.trace !== "string" ||
    !e.trace ||
    typeof e.duration !== "number" ||
    !Number.isFinite(e.duration) ||
    e.duration < 0 ||
    Object.keys(e).some((k) => !fields.includes(k))
  )
    return null;
  return { name: e.name, version: 1, trace: e.trace, duration: e.duration };
}
