export type Input = { exports: string[]; uses: Record<string, string[]> };
export function run(i: Input) {
  return Object.entries(i.uses)
    .flatMap(([app, names]) =>
      names.filter((n) => !i.exports.includes(n)).map((n) => app + ":" + n),
    )
    .sort();
}
