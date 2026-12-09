import { integer } from "../../shared/validation.ts";
export type Input = {
  budget: number;
  stages: { name: string; tokens: number }[];
};
export function run(i: Input) {
  integer(i.budget, "budget");
  let used = 0;
  const executed: string[] = [];
  for (const s of i.stages) {
    integer(s.tokens, "stage tokens");
    if (used + s.tokens > i.budget)
      return { used, executed, stoppedAt: s.name };
    used += s.tokens;
    executed.push(s.name);
  }
  return { used, executed, stoppedAt: null };
}
