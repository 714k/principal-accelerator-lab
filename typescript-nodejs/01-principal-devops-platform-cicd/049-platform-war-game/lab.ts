export type Input = {
  primaryChannel: boolean;
  backupChannel: boolean;
  fenced: boolean;
  acknowledged: string[];
  recovered: string[];
  rto: number;
  elapsed: number;
};
export function run(i: Input) {
  const missing = i.acknowledged.filter((id) => !i.recovered.includes(id));
  const blockers = [
    ...(!(i.primaryChannel || i.backupChannel) ? ["communications"] : []),
    ...(!i.fenced ? ["writer-fencing"] : []),
    ...(missing.length ? ["data-loss"] : []),
    ...(i.elapsed > i.rto ? ["rto"] : []),
  ];
  return { safe: !blockers.length, blockers, missing };
}
