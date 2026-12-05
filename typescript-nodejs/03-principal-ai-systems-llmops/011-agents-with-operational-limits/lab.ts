import { integer } from "../../shared/validation.ts";
export type Input = {
  capabilities: string[];
  maxSteps: number;
  budget: number;
  maxRepeats: number;
  plan: { tool: string; cost: number }[];
};
export function run(i: Input) {
  [i.maxSteps, i.budget, i.maxRepeats].forEach((n) => integer(n, "limit"));
  let spent = 0,
    steps = 0;
  const repeats = new Map<string, number>();
  for (const p of i.plan) {
    integer(p.cost, "stage cost");
    let stop: string | null = null;
    if (!i.capabilities.includes(p.tool)) stop = "capability";
    else if (steps >= i.maxSteps) stop = "steps";
    else if (spent + p.cost > i.budget) stop = "budget";
    else if ((repeats.get(p.tool) ?? 0) >= i.maxRepeats) stop = "repetition";
    if (stop) return { steps, spent, stop };
    spent += p.cost;
    steps++;
    repeats.set(p.tool, (repeats.get(p.tool) ?? 0) + 1);
  }
  return { steps, spent, stop: "complete" };
}
