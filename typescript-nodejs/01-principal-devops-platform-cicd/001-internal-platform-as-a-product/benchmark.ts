import { performance } from "node:perf_hooks";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { provisionFile, loadInventory } from "./adapter.ts";

const budgetMs = 25;
const dir = await mkdtemp(join(tmpdir(), "platform-001-bench-"));
const path = join(dir, "inventory.json");
const requests = [
  { service: "checkout", team: "team-a", version: "v2", quota: 8 },
  { service: "billing", team: "team-b", version: "v1", quota: 4 },
];
const durations: number[] = [];
let errors = 0;
let writes = 0;
const startedAt = new Date().toISOString();
try {
  for (let i = 0; i < 100; i++) {
    const start = performance.now();
    try {
      const result = await provisionFile(path, requests[i % 2]);
      writes += result.writes;
    } catch { errors++; }
    durations.push(performance.now() - start);
  }
  const finishedAt = new Date().toISOString();
  durations.sort((a, b) => a - b);
  const inventory = await loadInventory(path);
  console.log(JSON.stringify({
    label: "local adapter latency; not cloud provisioning time",
    node: process.version, requests: 100, input: requests,
    budgetP95Ms: budgetMs, startedAt, finishedAt,
    p50Ms: durations[49], p95Ms: durations[94],
    errors, inventorySize: Object.keys(inventory).length,
    writes, writesPerRequest: writes / 100,
    budgetMet: durations[94]! <= budgetMs,
  }, null, 2));
} finally { await rm(dir, { recursive: true, force: true }); }
