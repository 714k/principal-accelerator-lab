import { createHmac, timingSafeEqual } from "node:crypto";
export type Input = {
  issuer: string;
  audience: string;
  expectedAudience: string;
  scopes: string[];
  required: string;
  expires: number;
  now: number;
  tamper: boolean;
};
export function run(i: Input) {
  const key = "LOCAL-SYNTHETIC-ISSUER-KEY";
  const body = JSON.stringify([i.issuer, i.audience, i.scopes, i.expires]);
  const mac = (s: string) => createHmac("sha256", key).update(s).digest();
  const signature = mac(body);
  if (!timingSafeEqual(signature, mac(i.tamper ? body + "!" : body)))
    return "deny:signature";
  if (i.issuer !== "local-issuer") return "deny:issuer";
  if (i.audience !== i.expectedAudience) return "deny:audience";
  if (i.expires <= i.now) return "deny:expired";
  return i.scopes.includes(i.required) ? "allow" : "deny:scope";
}
