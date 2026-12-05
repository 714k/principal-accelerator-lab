import {
  integer,
  requireCondition as ensure,
} from "../../shared/validation.ts";
export type Input = {
  rows: { id: number; name: string; display: string | null }[];
  batch: number;
  legacyReaders: number;
  contract: boolean;
};
export function run(i: Input) {
  integer(i.batch, "batch", 1);
  let left = i.batch;
  const rows = i.rows.map((r) =>
    r.display === null && left-- > 0 ? { ...r, display: r.name } : { ...r },
  );
  ensure(
    !i.contract ||
      (i.legacyReaders === 0 && rows.every((r) => r.display !== null)),
    "Unsafe contraction",
  );
  return {
    rows,
    pending: rows.filter((r) => r.display === null).length,
    contracted: i.contract,
  };
}
