import { finite, requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  start: number;
  detected: number;
  acknowledged: number;
  recovered: number;
  commander: string;
  responders: string[];
};
export function run(i: Input) {
  [i.start, i.detected, i.acknowledged, i.recovered].forEach((n) =>
    finite(n, "timeline"),
  );
  ensure(
    i.start <= i.detected &&
      i.detected <= i.acknowledged &&
      i.acknowledged <= i.recovered,
    "Invalid event order",
  );
  ensure(
    !!i.commander &&
      ["checkout", "billing"].every((t) => i.responders.includes(t)),
    "Missing incident role",
  );
  return {
    detection: i.detected - i.start,
    acknowledgement: i.acknowledged - i.detected,
    recovery: i.recovered - i.start,
  };
}
