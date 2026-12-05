import { TenantPool } from "./lab.ts";
const pool = new TenantPool({ checkout: 4, billing: 2 });
const checkout = pool.acquire("checkout", "checkout", 4);
for (const [actor, target, units] of [
  ["checkout", "checkout", 1],
  ["billing", "checkout", 1],
] as const) {
  try {
    pool.acquire(actor, target, units);
  } catch (error) {
    console.log("Expected rejection:", (error as Error).message);
  }
}
const billing = pool.acquire("billing", "billing", 2);
console.log(
  JSON.stringify({
    exercise: "004",
    isolatedUsage: {
      checkout: pool.used("checkout"),
      billing: pool.used("billing"),
    },
  }),
);
pool.release("checkout", checkout);
pool.release("billing", billing);
console.log("Recovered usage:", pool.used("checkout"), pool.used("billing"));
