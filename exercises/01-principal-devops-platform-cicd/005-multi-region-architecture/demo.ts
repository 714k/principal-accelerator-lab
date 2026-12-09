import { RegionalStore } from "./lab.ts";
const store = new RegionalStore();
const old = store.token();
store.write(old, { id: "order-a", service: "checkout", at: 0 });
store.replicate();
store.write(old, { id: "order-b", service: "billing", at: 3 });
try {
  store.promote("west", 0);
} catch (error) {
  console.log("Expected rejection:", (error as Error).message);
}
console.log(
  JSON.stringify({ exercise: "005", failover: store.promote("west", 1) }),
);
try {
  store.write(old, { id: "stale", service: "checkout", at: 4 });
} catch (error) {
  console.log("Expected rejection:", (error as Error).message);
}
store.write(store.token(), { id: "order-b", service: "billing", at: 3 });
store.replicate();
console.log(
  "Failback after replay and replication:",
  store.promote("east", 0),
  store.records("east"),
);
