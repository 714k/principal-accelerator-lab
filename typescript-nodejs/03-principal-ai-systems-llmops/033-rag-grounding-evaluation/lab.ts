export type Input = {
  question: string;
  team: string;
  documents: { id: string; allowed: string[]; facts: Record<string, string> }[];
};
export function run(i: Input) {
  const supporting = i.documents.filter(
    (d) => d.allowed.includes(i.team) && Object.hasOwn(d.facts, i.question),
  );
  const values = [...new Set(supporting.map((d) => d.facts[i.question]!))];
  return {
    state: values.length === 1 ? "answer" : "abstain",
    answer: values.length === 1 ? values[0] : null,
    citations: values.length === 1 ? supporting.map((d) => d.id) : [],
  };
}
