export type Input = {
  evidence: { id: string; authorized: boolean; value: string | null }[];
};
export function run(i: Input) {
  const evidence = i.evidence.filter((e) => e.authorized && e.value !== null);
  const values = [...new Set(evidence.map((e) => e.value))];
  return {
    state:
      values.length === 0 ? "abstain" : values.length > 1 ? "review" : "answer",
    answer: values.length === 1 ? values[0] : null,
    sources: evidence.map((e) => e.id),
  };
}
