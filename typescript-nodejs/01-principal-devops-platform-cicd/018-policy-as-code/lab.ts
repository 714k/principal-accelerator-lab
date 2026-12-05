import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  service: string;
  public: boolean;
  policyVersion: number;
  now: number;
  exception: null | {
    rule: string;
    service: string;
    approver: string;
    expires: number;
  };
};
export function run(i: Input) {
  ensure(i.policyVersion === 2, "Unsupported policy");
  if (!i.public) return { allowed: true, reason: "private" };
  const e = i.exception;
  const allowed =
    !!e &&
    e.rule === "deny-public" &&
    e.service === i.service &&
    !!e.approver &&
    e.expires > i.now;
  return { allowed, reason: allowed ? "approved-exception" : "deny-public" };
}
