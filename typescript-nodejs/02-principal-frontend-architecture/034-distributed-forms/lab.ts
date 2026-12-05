export type Input = {
  current: number;
  responses: { version: number; valid: boolean }[];
};
export function run(i: Input) {
  let valid: boolean | null = null;
  let discarded = 0;
  for (const r of i.responses) {
    if (r.version === i.current) valid = r.valid;
    else discarded++;
  }
  return { valid, discarded };
}
