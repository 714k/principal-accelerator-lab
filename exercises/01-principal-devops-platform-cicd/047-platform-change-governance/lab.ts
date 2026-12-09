import { integer } from "../../shared/validation.ts";
export type Input = {
  usage: Record<string, number>;
  now: number;
  deadline: number;
  exception: null | { service: string; expires: number; approver: string };
};
export function run(i: Input) {
  Object.values(i.usage).forEach((n) => integer(n, "usage"));
  const active = Object.keys(i.usage)
    .filter((k) => i.usage[k]! > 0)
    .sort();
  if (!active.length) return "retire";
  if (i.now < i.deadline) return "coexist";
  return active.every(
    (s) =>
      i.exception?.service === s &&
      i.exception.expires > i.now &&
      !!i.exception.approver,
  )
    ? "coexist:exception"
    : "block";
}
