import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  generation: string;
  dimensions: number;
  indexes: { name: string; generation: string; dimensions: number }[];
};
export function run(i: Input) {
  const matching = i.indexes.filter(
    (x) => x.generation === i.generation && x.dimensions === i.dimensions,
  );
  ensure(matching.length === 1, "No unique compatible index");
  return matching[0]!.name;
}
