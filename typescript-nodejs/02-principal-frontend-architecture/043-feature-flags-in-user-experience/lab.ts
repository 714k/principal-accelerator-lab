export type Input = {
  server: boolean;
  provider: boolean;
  refresh: boolean;
  preserveSnapshot: boolean;
};
export function run(i: Input) {
  const initial = i.preserveSnapshot ? i.server : i.provider;
  return {
    initial,
    mismatch: initial !== i.server,
    current: i.refresh ? i.provider : initial,
  };
}
