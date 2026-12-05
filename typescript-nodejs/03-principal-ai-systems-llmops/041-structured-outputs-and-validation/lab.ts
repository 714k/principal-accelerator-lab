import { integer } from "../../shared/validation.ts";
export type Input = {
  allowedCustomers: string[];
  candidates: string[];
  maxAttempts: number;
};
export function run(i: Input) {
  integer(i.maxAttempts, "attempt limit", 1);
  let attempts = 0;
  for (const candidate of i.candidates.slice(0, i.maxAttempts)) {
    attempts++;
    try {
      const value = JSON.parse(candidate) as Record<string, unknown> | null;
      if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        Object.keys(value).every((k) => ["customer", "amount"].includes(k)) &&
        typeof value.customer === "string" &&
        i.allowedCustomers.includes(value.customer) &&
        typeof value.amount === "number" &&
        Number.isFinite(value.amount) &&
        value.amount >= 0
      )
        return { attempts, state: "valid", value };
    } catch {
      /* malformed JSON is a failed candidate, not an authorized action */
    }
  }
  return { attempts, state: "invalid", value: null };
}
