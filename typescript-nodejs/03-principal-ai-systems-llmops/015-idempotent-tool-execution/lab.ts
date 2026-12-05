import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  requests: { key: string; team: string; amount: number }[];
};
export function run(i: Input) {
  const ledger = new Map<string, { amount: number; result: number }>();
  let total = 0;
  const results: number[] = [];
  for (const r of i.requests) {
    const key = JSON.stringify([r.team, r.key]);
    const old = ledger.get(key);
    if (old) {
      ensure(old.amount === r.amount, "Idempotency conflict");
      results.push(old.result);
    } else {
      total += r.amount;
      ledger.set(key, { amount: r.amount, result: total });
      results.push(total);
    }
  }
  return { effects: ledger.size, total, results };
}
