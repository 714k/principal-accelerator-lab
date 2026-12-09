import { setTimeout as sleep } from "node:timers/promises";
import { integer } from "../../shared/validation.ts";
export type Input = {
  authorizedRanking: string[];
  delay: number;
  deadline: number;
};
export async function run(i: Input) {
  integer(i.delay, "delay");
  integer(i.deadline, "deadline", 1);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), i.deadline);
  try {
    await sleep(i.delay, undefined, { signal: controller.signal });
    return { fallback: false, ranking: [...i.authorizedRanking].reverse() };
  } catch (e) {
    if (!controller.signal.aborted) throw e;
    return { fallback: true, ranking: [...i.authorizedRanking] };
  } finally {
    clearTimeout(timer);
  }
}
