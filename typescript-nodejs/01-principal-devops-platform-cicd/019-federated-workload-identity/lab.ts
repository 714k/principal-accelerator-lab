import { createHmac, timingSafeEqual } from "node:crypto";
export type Input = {
  issuer: string;
  audience: string;
  expectedAudience: string;
  expires: number;
  now: number;
  tamper: boolean;
};
export function run(i: Input) {
  const key = "LOCAL-TEST-KEY-NOT-A-PRODUCTION-CREDENTIAL";
  const payload = JSON.stringify({
    iss: i.issuer,
    aud: i.audience,
    exp: i.expires,
  });
  const sign = (s: string) => createHmac("sha256", key).update(s).digest();
  const signature = sign(payload);
  const received = i.tamper ? payload + " " : payload;
  if (!timingSafeEqual(signature, sign(received))) return "deny:signature";
  if (i.issuer !== "platform") return "deny:issuer";
  if (i.audience !== i.expectedAudience) return "deny:audience";
  return i.expires > i.now ? "allow" : "deny:expired";
}
