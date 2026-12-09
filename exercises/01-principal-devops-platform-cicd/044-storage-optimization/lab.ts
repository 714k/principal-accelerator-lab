import { finite } from "../../shared/validation.ts";
export type Input = {
  objects: { id: string; critical: boolean; age: number }[];
  coldAfter: number;
  protectCritical: boolean;
};
export function run(i: Input) {
  finite(i.coldAfter, "age threshold");
  return i.objects.map((o) => {
    finite(o.age, "object age");
    const cold = o.age >= i.coldAfter && !(i.protectCritical && o.critical);
    return { id: o.id, tier: cold ? "cold" : "hot", latencyMs: cold ? 500 : 5 };
  });
}
