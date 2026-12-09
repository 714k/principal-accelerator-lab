export type Input = {
  network: boolean;
  readOnly: boolean;
  uid: number;
  hostSecrets: boolean;
  memoryMb: number;
  pids: number;
  cpuSeconds: number;
};
export function run(i: Input) {
  const violations = [
    ...(i.network ? ["network"] : []),
    ...(!i.readOnly ? ["root-writable"] : []),
    ...(i.uid <= 0 ? ["root-user"] : []),
    ...(i.hostSecrets ? ["host-secrets"] : []),
    ...(!(i.memoryMb > 0 && i.memoryMb <= 256) ? ["memory-limit"] : []),
    ...(!(i.pids > 0 && i.pids <= 32) ? ["process-limit"] : []),
    ...(!(i.cpuSeconds > 0 && i.cpuSeconds <= 2) ? ["cpu-limit"] : []),
  ];
  return { admit: !violations.length, violations };
}
