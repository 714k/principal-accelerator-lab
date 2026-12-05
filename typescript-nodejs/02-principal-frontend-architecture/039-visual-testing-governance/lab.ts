export type Input = {
  approvedCauses: string[];
  findings: { id: string; cause: string; critical: boolean }[];
};
export function run(i: Input) {
  return i.findings
    .filter((f) => f.critical || !i.approvedCauses.includes(f.cause))
    .map((f) => f.id)
    .sort();
}
