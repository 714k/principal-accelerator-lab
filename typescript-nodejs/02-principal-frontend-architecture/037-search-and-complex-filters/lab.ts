export type Input = {
  currentQuery: number;
  currentFilter: string;
  responses: { query: number; filter: string; items: string[] }[];
};
export function run(i: Input) {
  let items: string[] = [];
  let ignored = 0;
  for (const r of i.responses) {
    if (r.query === i.currentQuery && r.filter === i.currentFilter)
      items = [...r.items];
    else ignored++;
  }
  return { items, ignored };
}
