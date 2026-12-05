export type Input = {
  revision: number;
  proposals: { agent: string; revision: number; decision: string }[];
};
export function run(i: Input) {
  const current = i.proposals.filter((p) => p.revision === i.revision);
  const decisions = [...new Set(current.map((p) => p.decision))];
  return {
    decision: decisions.length === 1 ? decisions[0] : "escalate",
    stale: i.proposals
      .filter((p) => p.revision !== i.revision)
      .map((p) => p.agent),
  };
}
