import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline rerank",
    input: {
      authorizedRanking: ["a", "b"],
      delay: 0,
      deadline: 100,
    },
    expected: {
      fallback: false,
      ranking: ["b", "a"],
    },
  },
  {
    name: "deadline fallback",
    input: {
      authorizedRanking: ["a", "b"],
      delay: 1000,
      deadline: 5,
    },
    expected: {
      fallback: true,
      ranking: ["a", "b"],
    },
  },
  {
    name: "recovery reranker",
    input: {
      authorizedRanking: ["a", "b"],
      delay: 0,
      deadline: 100,
    },
    expected: {
      fallback: false,
      ranking: ["b", "a"],
    },
  },
  {
    name: "invalid deadline",
    input: {
      authorizedRanking: ["a", "b"],
      delay: 0,
      deadline: 0,
    },
    error: "deadline",
  },
] satisfies Scenario<Input>[];
