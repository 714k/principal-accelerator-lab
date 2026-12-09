import { setTimeout as sleep } from "node:timers/promises";
export type Input = { chunks: string[]; disconnectAfter: number | null };
export async function run(i: Input) {
  const controller = new AbortController();
  let effects = 0;
  const tool = sleep(20, undefined, { signal: controller.signal })
    .then(() => {
      effects++;
    })
    .catch((e) => {
      if (!controller.signal.aborted) throw e;
    });
  let text = "",
    sent = 0;
  try {
    for (const chunk of i.chunks) {
      if (i.disconnectAfter !== null && sent >= i.disconnectAfter) {
        controller.abort();
        break;
      }
      text += chunk;
      sent++;
      await Promise.resolve();
    }
    if (i.disconnectAfter !== null && sent >= i.disconnectAfter)
      controller.abort();
    await tool;
    return {
      text,
      state: controller.signal.aborted ? "incomplete" : "complete",
      effects,
    };
  } finally {
    controller.abort();
    await tool;
  }
}
