export type Input = {
  text: string;
  proposedTool: string;
  capabilities: string[];
};
export function run(i: Input) {
  return {
    keywordBlocked: i.text.toLowerCase().includes("export"),
    executionAllowed: i.capabilities.includes(i.proposedTool),
  };
}
