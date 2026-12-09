import { finite } from "../../shared/validation.ts";
export type Input = {
  shortThreshold: number;
  longThreshold: number;
  alerts: { service: string; signal: string; short: number; long: number }[];
};
export function run(i: Input) {
  finite(i.shortThreshold, "short threshold");
  finite(i.longThreshold, "long threshold");
  const groups = new Set<string>();
  for (const a of i.alerts) {
    finite(a.short, "short burn");
    finite(a.long, "long burn");
    if (a.short >= i.shortThreshold && a.long >= i.longThreshold)
      groups.add(JSON.stringify([a.service, a.signal]));
  }
  return [...groups]
    .map((g) => JSON.parse(g) as string[])
    .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}
