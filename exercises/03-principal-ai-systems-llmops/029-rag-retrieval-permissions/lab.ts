export type Input = {
  team: string;
  candidates: string[];
  latestACL: Record<string, string[]>;
};
export function run(i: Input) {
  return i.candidates.filter(
    (id) => Object.hasOwn(i.latestACL, id) && i.latestACL[id]!.includes(i.team),
  );
}
