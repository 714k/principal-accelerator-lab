import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  nonce: string;
  scriptNonce: string | null;
  inline: boolean;
};
export function run(i: Input) {
  ensure(/^[A-Za-z0-9-]{8,}$/.test(i.nonce), "Invalid nonce");
  return {
    header:
      "default-src 'none'; script-src 'nonce-" +
      i.nonce +
      "'; object-src 'none'; base-uri 'none'",
    modeledAllowed: i.inline && i.scriptNonce === i.nonce,
  };
}
