import { finite } from "../../shared/validation.ts";
export type Input = {
  fields: Record<string, number>;
  selected: string[];
  budget: number;
};
export function run(i: Input) {
  finite(i.budget, "complexity budget");
  const missing = i.selected.filter((f) => !Object.hasOwn(i.fields, f));
  const cost = i.selected.reduce(
    (s, f) => s + (Object.hasOwn(i.fields, f) ? i.fields[f]! : 0),
    0,
  );
  return { missing, cost, allowed: !missing.length && cost <= i.budget };
}
