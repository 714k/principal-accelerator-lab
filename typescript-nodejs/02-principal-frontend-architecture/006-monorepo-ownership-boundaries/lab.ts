export type Input = {
  edges: { from: string; to: string; entry: string }[];
  publicEntries: Record<string, string[]>;
};
export function run(i: Input) {
  return i.edges
    .filter(
      (e) =>
        e.from !== e.to &&
        !(
          Object.hasOwn(i.publicEntries, e.to) &&
          i.publicEntries[e.to]!.includes(e.entry)
        ),
    )
    .map((e) => e.from + "->" + e.to + "/" + e.entry);
}
