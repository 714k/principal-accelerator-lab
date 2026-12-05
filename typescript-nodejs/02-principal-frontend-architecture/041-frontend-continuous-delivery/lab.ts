export type Input = {
  candidateShell: number;
  previousShell: number;
  modules: { name: string; min: number; max: number; available: boolean }[];
};
export function run(i: Input) {
  const blocked = i.modules
    .filter(
      (m) =>
        !m.available || i.candidateShell < m.min || i.candidateShell > m.max,
    )
    .map((m) => m.name);
  return {
    shell: blocked.length ? i.previousShell : i.candidateShell,
    blocked,
    action: blocked.length ? "retain" : "release",
  };
}
