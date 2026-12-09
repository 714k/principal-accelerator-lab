import { createHash } from "node:crypto";
export type Input = {
  built: string;
  promoted: string;
  approved: string[];
  schema: number;
  supportedSchemas: number[];
};
export function run(i: Input) {
  const digest = (s: string) => createHash("sha256").update(s).digest("hex");
  if (digest(i.built) !== digest(i.promoted)) return "reject:rebuilt";
  if (!i.approved.some((a) => digest(a) === digest(i.promoted)))
    return "reject:unapproved";
  return i.supportedSchemas.includes(i.schema)
    ? "promote"
    : "reject:config-schema";
}
