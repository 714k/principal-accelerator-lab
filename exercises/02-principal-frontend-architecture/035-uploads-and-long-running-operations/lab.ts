import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  total: number;
  chunks: { index: number; data: string }[];
};
export function run(i: Input) {
  integer(i.total, "total chunks", 1);
  const chunks = new Map<number, Buffer>();
  for (const c of i.chunks) {
    integer(c.index, "chunk index");
    ensure(c.index < i.total, "Index outside upload");
    const bytes = Buffer.from(c.data);
    const old = chunks.get(c.index);
    ensure(!old || old.equals(bytes), "Conflicting chunk");
    chunks.set(c.index, bytes);
  }
  const complete = chunks.size === i.total;
  return {
    complete,
    received: chunks.size,
    payload: complete
      ? Buffer.concat(
          [...chunks].sort(([a], [b]) => a - b).map(([, b]) => b),
        ).toString()
      : null,
  };
}
