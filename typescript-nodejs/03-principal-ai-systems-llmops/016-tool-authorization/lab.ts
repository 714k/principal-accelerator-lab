export type Input = {
  actor: string;
  tool: string;
  resourceOwner: string;
  capabilities: string[];
};
export function run(i: Input) {
  if (!i.capabilities.includes(i.tool)) return "deny:capability";
  if (i.actor !== i.resourceOwner) return "deny:resource";
  return "dispatch";
}
