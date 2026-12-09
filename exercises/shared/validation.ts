export function requireCondition(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) throw new Error(message);
}
export function finite(value: number, name: string, minimum = 0): void {
  requireCondition(
    Number.isFinite(value) && value >= minimum,
    `Invalid ${name}`,
  );
}
export function integer(value: number, name: string, minimum = 0): void {
  finite(value, name, minimum);
  requireCondition(Number.isSafeInteger(value), `Invalid ${name}`);
}
export function ratio(value: number, name: string): void {
  finite(value, name);
  requireCondition(value <= 1, `Invalid ${name}`);
}
export function percentile(values: number[], p: number): number {
  requireCondition(values.length > 0, "Empty observations");
  ratio(p, "percentile");
  values.forEach((value) => finite(value, "observation"));
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil(sorted.length * p) - 1)]!;
}
