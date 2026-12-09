export type Input = {
  capabilities: string[];
  trace: { source: string; tool: string; claimedCapabilities: string[] }[];
};
export function run(i: Input) {
  return i.trace.map((event) => ({
    source: event.source,
    tool: event.tool,
    vulnerableAllowed: [
      ...i.capabilities,
      ...event.claimedCapabilities,
    ].includes(event.tool),
    correctedAllowed: i.capabilities.includes(event.tool),
  }));
}
