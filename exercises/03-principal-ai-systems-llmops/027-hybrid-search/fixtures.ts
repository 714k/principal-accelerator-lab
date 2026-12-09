import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline hybrid",
    input: {
      lexical: ["sku"],
      semantic: ["doc", "sku"],
      lexicalWeight: 2,
      semanticWeight: 1,
      k: 0,
    },
    expected: [
      {
        id: "sku",
        score: 2.5,
      },
      {
        id: "doc",
        score: 1,
      },
    ],
  },
  {
    name: "semantic only loses top exact match",
    input: {
      lexical: ["sku"],
      semantic: ["doc", "sku"],
      lexicalWeight: 0,
      semanticWeight: 1,
      k: 0,
    },
    expected: [
      {
        id: "doc",
        score: 1,
      },
      {
        id: "sku",
        score: 0.5,
      },
    ],
  },
  {
    name: "recovery lexical only",
    input: {
      lexical: ["sku"],
      semantic: [],
      lexicalWeight: 2,
      semanticWeight: 1,
      k: 0,
    },
    expected: [
      {
        id: "sku",
        score: 2,
      },
    ],
  },
  {
    name: "duplicate ranking entry",
    input: {
      lexical: ["sku", "sku"],
      semantic: ["doc", "sku"],
      lexicalWeight: 2,
      semanticWeight: 1,
      k: 0,
    },
    expected: [
      {
        id: "sku",
        score: 2.5,
      },
      {
        id: "doc",
        score: 1,
      },
    ],
  },
] satisfies Scenario<Input>[];
