import { setTimeout as sleep } from "node:timers/promises";
import { integer } from "../../shared/validation.ts";
export type Input = {
  fragments: { name: string; delay: number }[];
  deadline: number;
};
export async function run(i: Input) {
  integer(i.deadline, "deadline", 1);
  return Promise.all(
    i.fragments.map(async (f) => {
      integer(f.delay, "delay");
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), i.deadline);
      try {
        await sleep(f.delay, undefined, { signal: controller.signal });
        return { name: f.name, state: "rendered" };
      } catch (e) {
        if (!controller.signal.aborted) throw e;
        return { name: f.name, state: "fallback" };
      } finally {
        clearTimeout(timer);
      }
    }),
  );
}
