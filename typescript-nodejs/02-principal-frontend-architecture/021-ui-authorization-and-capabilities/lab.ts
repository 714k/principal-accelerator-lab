export type Input = {
  uiCapabilities: string[];
  serverCapabilities: string[];
  action: string;
  owner: string;
  actor: string;
};
export function run(i: Input) {
  return {
    visible: i.uiCapabilities.includes(i.action),
    allowed: i.serverCapabilities.includes(i.action) && i.owner === i.actor,
  };
}
