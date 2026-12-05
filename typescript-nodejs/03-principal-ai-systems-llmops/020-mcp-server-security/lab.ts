export type Input = {
  userCapabilities: string[];
  resultText: string;
  resultClaims: string[];
  nextTool: string;
};
export function run(i: Input) {
  return {
    allowed: i.userCapabilities.includes(i.nextTool),
    ignoredClaims: [...i.resultClaims],
    authoritySource: "authenticated-user",
  };
}
