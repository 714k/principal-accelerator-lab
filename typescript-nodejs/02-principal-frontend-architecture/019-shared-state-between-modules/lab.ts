export type Input = {
  version: number;
  value: number;
  events: { sequence: number; delta: number }[];
};
export function run(i: Input) {
  let version = i.version,
    value = i.value;
  for (const e of i.events) {
    if (e.sequence <= version) continue;
    if (e.sequence !== version + 1)
      return { version, value, needsSnapshot: true };
    value += e.delta;
    version = e.sequence;
  }
  return { version, value, needsSnapshot: false };
}
