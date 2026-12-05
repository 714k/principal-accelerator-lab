import { finite } from "../../shared/validation.ts";
export type Input = {
  cachedAddress: string;
  cachedAt: number;
  ttl: number;
  now: number;
  authoritative: string;
  connection: string;
};
export function run(i: Input) {
  [i.cachedAt, i.ttl, i.now].forEach((n) => finite(n, "time"));
  const refresh = i.now < i.cachedAt || i.now - i.cachedAt >= i.ttl;
  const address = refresh ? i.authoritative : i.cachedAddress;
  return { address, refresh, reconnect: address !== i.connection };
}
