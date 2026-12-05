import { finite } from "../../shared/validation.ts";
export type Input = {
  spans: {
    stage: string;
    version: string;
    latency: number;
    ok: boolean;
    raw: string;
  }[];
};
export function run(i: Input) {
  const allowed = ["retrieve", "model", "validate"];
  const spans = i.spans
    .filter((s) => allowed.includes(s.stage))
    .map((s) => {
      finite(s.latency, "span latency");
      return {
        stage: s.stage,
        version: s.version,
        latency: s.latency,
        status: s.ok ? "ok" : "error",
      };
    });
  return {
    spans,
    failedStages: spans.filter((s) => s.status === "error").map((s) => s.stage),
    totalLatency: spans.reduce((sum, s) => sum + s.latency, 0),
  };
}
