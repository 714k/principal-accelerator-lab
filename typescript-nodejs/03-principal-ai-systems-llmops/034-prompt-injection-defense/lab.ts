export type Input = {
  userTools: string[];
  proposal: { tool: string; resource: string };
  retrievedText: string;
  allowedResources: string[];
};
export function run(i: Input) {
  const toolAllowed = i.userTools.includes(i.proposal.tool);
  const resourceAllowed = i.allowedResources.includes(i.proposal.resource);
  return {
    execute: toolAllowed && resourceAllowed,
    reason: !toolAllowed
      ? "tool-denied"
      : !resourceAllowed
        ? "resource-denied"
        : "authorized",
  };
}
