export type Input = {
  base: Record<string, unknown>;
  override: Record<string, unknown>;
  current: Record<string, unknown>;
};
export function run(i: Input) {
  const merged = { ...i.base, ...i.override };
  const valid =
    typeof merged.timeout === "number" &&
    Number.isFinite(merged.timeout) &&
    merged.timeout > 0 &&
    typeof merged.retries === "number" &&
    Number.isInteger(merged.retries) &&
    merged.retries >= 0 &&
    merged.retries <= 5;
  return { accepted: valid, config: valid ? merged : { ...i.current } };
}
