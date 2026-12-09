import { integer } from "../../shared/validation.ts";
export type Input = {
  ready: number;
  minAvailable: number;
  evict: number;
  spare: number;
};
export function run(i: Input) {
  Object.values(i).forEach((n) => integer(n, "pod count"));
  if (i.evict > i.ready)
    return { allowed: false, remaining: i.ready + i.spare };
  const remaining = i.ready + i.spare - i.evict;
  return { allowed: remaining >= i.minAvailable, remaining };
}
