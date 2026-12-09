import { createHash } from "node:crypto";
export type Input = {
  now: number;
  maxAge: number;
  backups: { id: string; at: number; records: string[]; corrupt: boolean }[];
};
export function run(i: Input) {
  const hash = (s: string) => createHash("sha256").update(s).digest("hex");
  for (const b of [...i.backups].sort((a, b) => b.at - a.at)) {
    const original = JSON.stringify(b.records);
    const stored = b.corrupt ? original + "!" : original;
    if (
      b.at <= i.now &&
      i.now - b.at <= i.maxAge &&
      hash(original) === hash(stored)
    )
      return { id: b.id, records: [...b.records], age: i.now - b.at };
  }
  return null;
}
