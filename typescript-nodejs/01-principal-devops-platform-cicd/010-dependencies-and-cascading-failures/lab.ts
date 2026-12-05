export type Policy = {
  maxAttempts: number;
  attemptMs: number;
  backoffMs: number;
  deadlineMs: number;
};
export function retryPlan(policy: Policy): {
  attempts: number;
  elapsedMs: number;
} {
  if (
    !Number.isInteger(policy.maxAttempts) ||
    policy.maxAttempts < 1 ||
    policy.maxAttempts > 100 ||
    ![policy.attemptMs, policy.backoffMs, policy.deadlineMs].every(
      Number.isFinite,
    ) ||
    policy.attemptMs <= 0 ||
    policy.backoffMs < 0 ||
    policy.deadlineMs < 0
  )
    throw new Error("Invalid retry policy");
  let attempts = 0;
  let elapsedMs = 0;
  while (attempts < policy.maxAttempts) {
    const nextCost = policy.attemptMs + (attempts === 0 ? 0 : policy.backoffMs);
    if (elapsedMs + nextCost > policy.deadlineMs) break;
    elapsedMs += nextCost;
    attempts++;
  }
  return { attempts, elapsedMs };
}
export class CircuitBreaker {
  private failures = 0;
  private openedAt: number | undefined;
  private probing = false;
  private threshold: number;
  private cooldownMs: number;
  private clock: () => number;
  constructor(threshold: number, cooldownMs: number, clock: () => number) {
    if (
      !Number.isInteger(threshold) ||
      threshold < 1 ||
      !Number.isFinite(cooldownMs) ||
      cooldownMs < 0
    )
      throw new Error("Invalid breaker");
    this.threshold = threshold;
    this.cooldownMs = cooldownMs;
    this.clock = clock;
  }
  async call<T>(operation: () => Promise<T>): Promise<T> {
    if (this.probing) throw new Error("Circuit open");
    if (this.openedAt !== undefined) {
      if (this.clock() - this.openedAt < this.cooldownMs)
        throw new Error("Circuit open");
      this.probing = true;
    }
    // Calls already in flight when the circuit opens must not close it on late success.
    const probe = this.probing;
    try {
      const result = await operation();
      if (probe || this.openedAt === undefined) {
        this.failures = 0;
        this.openedAt = undefined;
      }
      return result;
    } catch (error) {
      this.failures++;
      if (probe || this.failures >= this.threshold)
        this.openedAt = this.clock();
      throw error;
    } finally {
      if (probe) this.probing = false;
    }
  }
}
