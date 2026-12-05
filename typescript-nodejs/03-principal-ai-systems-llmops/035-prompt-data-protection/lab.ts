import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = { input: Record<string, unknown> };
export function run(i: Input) {
  ensure(typeof i.input.question === "string", "Missing question");
  const question = i.input.question
    .replace(/secret_[A-Za-z0-9]+/g, "[redacted]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]");
  return { question };
}
