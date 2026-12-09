import { allocate } from "./lab.ts";
const baseline = [
  { service: "checkout", requested: 40, reservation: 60, limit: 80 },
  { service: "billing", requested: 20, reservation: 20, limit: 60 },
];
const spike = baseline.map((d) => ({ ...d, requested: 120 }));
console.log(
  JSON.stringify(
    {
      exercise: "008",
      units: "operations per model second",
      capacity: 100,
      baseline: allocate(100, baseline),
      spike: allocate(100, spike),
      recovery: allocate(100, baseline),
    },
    null,
    2,
  ),
);
