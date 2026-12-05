import { createHash } from "node:crypto";
export type Action = { tool: string; resource: string; amount: number };
export type Input = {
  approved: Action;
  proposed: Action;
  expires: number;
  now: number;
  approver: string;
};
export function run(i: Input) {
  const hash = (a: Action) =>
    createHash("sha256")
      .update(JSON.stringify([a.tool, a.resource, a.amount]))
      .digest("hex");
  if (!i.approver || i.now >= i.expires) return "deny:approval";
  return hash(i.approved) === hash(i.proposed)
    ? "execute-approved-action"
    : "deny:changed-arguments";
}
