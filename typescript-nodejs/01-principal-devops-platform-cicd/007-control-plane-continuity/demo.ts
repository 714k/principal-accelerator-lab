import { Controller } from "./lab.ts";
const controller = new Controller({ checkout: "v1", billing: "v1" });
const desired = { checkout: "v2", billing: "v2" } as const;
try {
  controller.reconcile(desired, 1);
} catch (error) {
  console.log("Injected failure:", (error as Error).message);
}
controller.setAvailable(false);
console.log(
  JSON.stringify({
    exercise: "007",
    duringOutage: [controller.serve("checkout"), controller.serve("billing")],
  }),
);
controller.setAvailable(true);
controller.reconcile(desired);
controller.reconcile(desired);
console.log(
  "Recovered:",
  controller.snapshot(),
  "updates:",
  controller.updateCount(),
);
controller.reconcile({ checkout: "v1", billing: "v1" });
console.log("Rollback:", controller.snapshot());
