export type Input = {
  chainCA: string;
  trust: string[];
  host: string;
  certificateHost: string;
  now: number;
  notBefore: number;
  notAfter: number;
};
export function run(i: Input) {
  if (!i.trust.includes(i.chainCA)) return "reject:trust";
  if (i.host !== i.certificateHost) return "reject:hostname";
  return i.now >= i.notBefore && i.now < i.notAfter
    ? "accept"
    : "reject:validity";
}
