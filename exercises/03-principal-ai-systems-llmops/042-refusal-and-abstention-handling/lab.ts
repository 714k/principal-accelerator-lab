export type Input = {
  policyAllowed: boolean;
  hasEvidence: boolean;
  modelRefused: boolean;
};
export function run(i: Input) {
  if (!i.policyAllowed) return { state: "refusal", action: "explain-policy" };
  if (!i.hasEvidence)
    return { state: "abstention", action: "request-evidence" };
  if (i.modelRefused)
    return { state: "unnecessary-refusal", action: "review-or-retry" };
  return { state: "answer", action: "show-provenance" };
}
