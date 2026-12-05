import { integer } from "../../shared/validation.ts";
export type Input = {
  team: string;
  reservations: Record<string, number>;
  used: Record<string, number>;
  tokens: number;
  restricted: boolean;
  provider: "public" | "private";
};
export function run(i: Input) {
  integer(i.tokens, "tokens", 1);
  if (i.restricted && i.provider === "public") return "deny:privacy";
  if (
    !Object.hasOwn(i.reservations, i.team) ||
    (i.used[i.team] ?? 0) + i.tokens > i.reservations[i.team]!
  )
    return "deny:quota";
  return "admit";
}
