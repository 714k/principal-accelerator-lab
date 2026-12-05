import { integer } from "../../shared/validation.ts";
export type Input = {
  now: number;
  observedAt: number;
  maxAge: number;
  service: string;
  allowedErrors: number;
  errors: number;
  exception: null | { service: string; approver: string; expires: number };
};
export function run(i: Input) {
  [i.now, i.observedAt, i.maxAge, i.allowedErrors, i.errors].forEach((n) =>
    integer(n, "budget input"),
  );
  if (i.observedAt > i.now || i.now - i.observedAt > i.maxAge)
    return "hold:stale";
  if (i.errors <= i.allowedErrors) return "release";
  const e = i.exception;
  return e &&
    e.service === i.service &&
    e.approver.length > 0 &&
    e.expires > i.now
    ? "release:exception"
    : "hold:budget";
}
