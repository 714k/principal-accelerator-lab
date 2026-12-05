import { provision } from "./lab.ts";
const checkout = {
  service: "checkout",
  team: "team-a",
  version: "v2",
  quota: 8,
};
const billing = { service: "billing", team: "team-b", version: "v1", quota: 4 };
const first = provision(provision({}, checkout).inventory, billing);
const migrated = provision(first.inventory, { ...billing, version: "v2" });
console.log(
  JSON.stringify(
    {
      exercise: "001",
      baseline: first,
      repeat: provision(first.inventory, billing).action,
      migrated,
      rollback: provision(migrated.inventory, billing),
    },
    null,
    2,
  ),
);
try {
  provision(first.inventory, { ...billing, version: "v3" });
} catch (error) {
  console.log("Expected rejection:", (error as Error).message);
}
