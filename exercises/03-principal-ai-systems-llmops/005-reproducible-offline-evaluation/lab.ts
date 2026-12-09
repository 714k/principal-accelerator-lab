import { createHash } from "node:crypto";
import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  dataset: { id: string; label: string }[];
  comparison: { id: string; label: string }[];
  outputs: Record<string, string>;
};
export function run(i: Input) {
  const canonical = (rows: Input["dataset"]) =>
    JSON.stringify(
      [...rows]
        .sort((a, b) => a.id.localeCompare(b.id))
        .map((r) => [r.id, r.label]),
    );
  const hash = (s: string) => createHash("sha256").update(s).digest("hex");
  ensure(
    i.dataset.length > 0 &&
      new Set(i.dataset.map((r) => r.id)).size === i.dataset.length,
    "Invalid dataset",
  );
  ensure(
    hash(canonical(i.dataset)) === hash(canonical(i.comparison)),
    "Dataset drift",
  );
  const correct = i.dataset.filter((r) => i.outputs[r.id] === r.label).length;
  return {
    correct,
    total: i.dataset.length,
    accuracy: correct / i.dataset.length,
  };
}
