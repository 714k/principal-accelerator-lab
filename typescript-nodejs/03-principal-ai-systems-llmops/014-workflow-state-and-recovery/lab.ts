import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  attempts: { operation: string; amount: number; crashAfterEffect: boolean }[];
};
export function run(i: Input) {
  const effects = new Map<string, number>();
  const done = new Set<string>();
  let balance = 0;
  for (const a of i.attempts) {
    if (effects.has(a.operation))
      ensure(effects.get(a.operation) === a.amount, "Conflicting operation");
    else {
      effects.set(a.operation, a.amount);
      balance += a.amount;
    }
    if (!a.crashAfterEffect) done.add(a.operation);
  }
  return { balance, effects: effects.size, completed: [...done].sort() };
}
