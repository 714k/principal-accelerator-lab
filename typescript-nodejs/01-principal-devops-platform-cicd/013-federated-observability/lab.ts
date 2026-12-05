import { requireCondition as ensure } from "../../shared/validation.ts";
export type Input = {
  spans: {
    id: string;
    parent: string | null;
    trace: string;
    service: string;
  }[];
};
export function run(i: Input) {
  ensure(
    new Set(i.spans.map((s) => s.id)).size === i.spans.length,
    "Duplicate span",
  );
  const byId = new Map(i.spans.map((s) => [s.id, s]));
  return i.spans.flatMap((s) => {
    if (s.parent === null) return [];
    const parent = byId.get(s.parent);
    const seen = new Set([s.id]);
    let cursor = parent;
    while (cursor) {
      if (seen.has(cursor.id)) return [s.id + ":cycle"];
      seen.add(cursor.id);
      cursor = cursor.parent ? byId.get(cursor.parent) : undefined;
    }
    return !parent
      ? [s.id + ":missing-parent"]
      : parent.trace !== s.trace
        ? [s.id + ":trace-break"]
        : [];
  });
}
