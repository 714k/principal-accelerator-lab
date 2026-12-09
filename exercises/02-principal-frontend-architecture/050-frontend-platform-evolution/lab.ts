export type Input = {
  apps: { name: string; version: number; legacyRequests: number }[];
  now: number;
  rollbackUntil: number;
};
export function run(i: Input) {
  const blockers = i.apps
    .filter((a) => a.version < 2 || a.legacyRequests > 0)
    .map((a) => a.name);
  return {
    adoption: i.apps.length
      ? i.apps.filter((a) => a.version === 2).length / i.apps.length
      : 0,
    retire: !blockers.length && i.now >= i.rollbackUntil,
    blockers,
    keepRollback: i.now < i.rollbackUntil,
  };
}
