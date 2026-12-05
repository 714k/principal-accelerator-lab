import { CircuitBreaker, retryPlan } from "./lab.ts";
const naive = retryPlan({
  maxAttempts: 4,
  attemptMs: 100,
  backoffMs: 0,
  deadlineMs: 400,
});
const bounded = retryPlan({
  maxAttempts: 4,
  attemptMs: 100,
  backoffMs: 20,
  deadlineMs: 250,
});
let now = 0;
const checkout = new CircuitBreaker(2, 1_000, () => now);
const billing = new CircuitBreaker(2, 1_000, () => now);
let dependencyCalls = 0;
for (let i = 0; i < 5; i++) {
  try {
    await checkout.call(async () => {
      dependencyCalls++;
      throw new Error("Dependency unavailable");
    });
  } catch (error) {
    console.log("Checkout:", (error as Error).message);
  }
}
console.log(
  JSON.stringify({
    exercise: "010",
    requestsPerModelSecond: 60,
    naiveAttempts: 60 * naive.attempts,
    boundedAttempts: 60 * bounded.attempts,
    dependencyCalls,
    billing: await billing.call(async () => "healthy"),
  }),
);
now = 1_000;
console.log("Recovery probe:", await checkout.call(async () => "recovered"));
