import { integer } from "../../shared/validation.ts";
export type Input = {
  maxAttempts: number;
  outcomes: { ok: boolean; rawError: string }[];
};
export function run(i: Input) {
  integer(i.maxAttempts, "attempt cap", 1);
  const logs: { attempt: number; status: string }[] = [];
  let state = "failed";
  for (const outcome of i.outcomes.slice(0, i.maxAttempts)) {
    logs.push({
      attempt: logs.length + 1,
      status: outcome.ok ? "ok" : "tool_error",
    });
    if (outcome.ok) {
      state = "complete";
      break;
    }
  }
  return { state, logs };
}
