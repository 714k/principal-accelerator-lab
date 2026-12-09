export type Input = {
  app: string;
  runtime: number;
  required: number;
  now: number;
  exception: null | { app: string; expires: number; owner: string };
};
export function run(i: Input) {
  if (i.runtime >= i.required) return "standard";
  const e = i.exception;
  return e && e.app === i.app && e.expires > i.now && !!e.owner
    ? "exception"
    : "blocked";
}
