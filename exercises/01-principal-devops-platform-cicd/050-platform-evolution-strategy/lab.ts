import { integer } from "../../shared/validation.ts";
export type Input = {
  versions: Record<string, number>;
  costPerGeneration: number;
  budget: number;
  rollback: boolean;
};
export function run(i: Input) {
  integer(i.costPerGeneration, "cost");
  integer(i.budget, "budget");
  const versions = Object.fromEntries(
    Object.entries(i.versions).map(([s, v]) => {
      integer(v, "version", 1);
      return [s, i.rollback ? 1 : v];
    }),
  );
  const values = Object.values(versions);
  const cost = new Set(values).size * i.costPerGeneration;
  return {
    versions,
    adoption: values.length
      ? values.filter((v) => v === 2).length / values.length
      : 0,
    cost,
    expand: cost <= i.budget,
  };
}
