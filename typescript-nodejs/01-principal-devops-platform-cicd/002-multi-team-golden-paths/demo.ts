import { render, drift, migrate } from "./lab.ts";
const checkout = render("checkout", 1, { team: "a" });
const billing = render("billing", 1, { team: "b" });
const changed = { ...billing, telemetry: false };
console.log(
  JSON.stringify(
    {
      exercise: "002",
      baseline: [checkout, billing],
      drift: drift(changed),
      migrated: migrate(checkout, 2),
      rollback: migrate(migrate(checkout, 2), 1),
    },
    null,
    2,
  ),
);
try {
  migrate(changed, 2);
} catch (error) {
  console.log("Expected rejection:", (error as Error).message);
}
