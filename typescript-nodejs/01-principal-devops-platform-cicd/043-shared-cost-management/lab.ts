import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  direct: Record<string, number>;
  shared: number;
  unattributed: number;
};
export function run(i: Input) {
  [i.shared, i.unattributed, ...Object.values(i.direct)].forEach((n) =>
    integer(n, "cost cents"),
  );
  const teams = Object.keys(i.direct).sort();
  ensure(teams.length > 0, "No cost owners");
  const base = Math.floor(i.shared / teams.length),
    remainder = i.shared % teams.length;
  const ledger = Object.fromEntries(
    teams.map((t, n) => [t, i.direct[t]! + base + (n < remainder ? 1 : 0)]),
  );
  return {
    ledger,
    unattributed: i.unattributed,
    total: Object.values(ledger).reduce((a, b) => a + b, 0) + i.unattributed,
  };
}
