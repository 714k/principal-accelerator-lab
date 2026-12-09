import { integer } from "../../shared/validation.ts";
export type Input = {
  limit: number;
  errors: { code: string; message: string }[];
};
export function run(i: Input) {
  integer(i.limit, "sample limit");
  const groups = new Map<string, { count: number; samples: string[] }>();
  for (const e of i.errors) {
    const key = /^E_[A-Z_]+$/.test(e.code) ? e.code : "E_UNKNOWN";
    const group = groups.get(key) ?? { count: 0, samples: [] };
    group.count++;
    const safe = e.message
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
      .replace(/token=[^\s]+/g, "token=[redacted]");
    if (group.samples.length < i.limit) group.samples.push(safe);
    groups.set(key, group);
  }
  return Object.fromEntries(groups);
}
