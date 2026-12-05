export type Input = {
  provider: number;
  consumers: { name: string; min: number; max: number }[];
};
export function run(i: Input) {
  const blocked = i.consumers
    .filter((c) => i.provider < c.min || i.provider > c.max)
    .map((c) => c.name)
    .sort();
  return { publish: blocked.length === 0, blocked };
}
