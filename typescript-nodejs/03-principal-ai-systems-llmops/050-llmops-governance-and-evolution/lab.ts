import { integer } from "../../shared/validation.ts";
export type Input = {
  fields: string[];
  consumers: { name: string; generation: number; requires: string }[];
  costPerGeneration: number;
  budget: number;
  retireOld: boolean;
};
export function run(i: Input) {
  integer(i.costPerGeneration, "cost");
  integer(i.budget, "budget");
  const incompatible = i.consumers
    .filter(
      (c) =>
        !i.fields.includes(c.requires) || (i.retireOld && c.generation === 1),
    )
    .map((c) => c.name);
  const cost =
    new Set(i.consumers.map((c) => c.generation)).size * i.costPerGeneration;
  return {
    compatible: !incompatible.length && cost <= i.budget,
    incompatible,
    cost,
    adoption: i.consumers.length
      ? i.consumers.filter((c) => c.generation === 2).length /
        i.consumers.length
      : 0,
  };
}
