import { finite, requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  viewport: number;
  dpr: number;
  candidates: { width: number; bytes: number }[];
  budget: number;
};
export function run(i: Input) {
  finite(i.viewport, "viewport", 1);
  finite(i.dpr, "dpr", 1);
  ensure(i.candidates.length > 0, "No candidates");
  const candidates = [...i.candidates].sort((a, b) => a.width - b.width);
  const selected =
    candidates.find((c) => c.width >= i.viewport * i.dpr) ?? candidates.at(-1)!;
  return { ...selected, withinBudget: selected.bytes <= i.budget };
}
