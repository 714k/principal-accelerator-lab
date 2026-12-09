import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = { provider: "a" | "b"; payload: Record<string, unknown> };
export function run(i: Input) {
  const answer = i.provider === "a" ? i.payload.text : i.payload.content;
  const usage = i.provider === "a" ? i.payload.tokens : i.payload.usage;
  ensure(typeof answer === "string", "Malformed answer");
  ensure(typeof usage === "number", "Malformed usage");
  integer(usage, "usage");
  return { answer, usage };
}
