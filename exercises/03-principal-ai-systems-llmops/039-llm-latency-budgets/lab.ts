import { finite } from "../../shared/validation.ts";
export type Input = {
  budget: number;
  required: string;
  routes: {
    name: string;
    retrieval: number;
    ttft: number;
    tool: number;
    capabilities: string[];
  }[];
};
export function run(i: Input) {
  finite(i.budget, "deadline");
  for (const r of i.routes) {
    [r.retrieval, r.ttft, r.tool].forEach((n) => finite(n, "latency"));
    const total = r.retrieval + r.ttft + r.tool;
    if (r.capabilities.includes(i.required) && total <= i.budget)
      return { route: r.name, total };
  }
  return { route: null, total: null };
}
