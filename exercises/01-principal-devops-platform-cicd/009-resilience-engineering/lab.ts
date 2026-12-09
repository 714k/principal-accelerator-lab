export type Consumer = "checkout" | "billing";
export type Sample = { stage: number; service: Consumer; latencyMs: number };
export class DelayInjector {
  delayMs = 0;
  async call(service: Consumer): Promise<void> {
    if (service === "checkout" && this.delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, this.delayMs));
    }
  }
}
export async function experiment(
  injector: DelayInjector,
  stages: number[],
  stopMs: number,
  probe: (service: Consumer) => Promise<void> = (service) =>
    injector.call(service),
  clock: () => number = () => performance.now(),
): Promise<{ aborted: boolean; samples: Sample[] }> {
  const samples: Sample[] = [];
  try {
    if (
      !Number.isFinite(stopMs) ||
      stopMs <= 0 ||
      stages.some((n) => !Number.isFinite(n) || n < 0 || n > 1_000)
    ) {
      throw new Error("Invalid experiment bounds");
    }
    for (const stage of stages) {
      injector.delayMs = stage;
      for (const service of ["billing", "checkout"] as const) {
        const start = clock();
        await probe(service);
        const latencyMs = clock() - start;
        samples.push({ stage, service, latencyMs });
        if (latencyMs >= stopMs) return { aborted: true, samples };
      }
    }
    return { aborted: false, samples };
  } finally {
    injector.delayMs = 0;
  }
}
