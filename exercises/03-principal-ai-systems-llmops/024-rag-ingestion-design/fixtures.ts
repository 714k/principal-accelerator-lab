import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline canonical deduplication",
    input: {
      json: '[{"id":"a","text":" hello "},{"id":"a","text":"hello"},{"id":"b","text":"sales"}]',
    },
    expected: [
      {
        id: "a",
        text: "hello",
      },
      {
        id: "b",
        text: "sales",
      },
    ],
  },
  {
    name: "empty source text",
    input: {
      json: '[{"id":"a","text":" "}]',
    },
    error: "Invalid source",
  },
  {
    name: "recovery valid source",
    input: {
      json: '[{"id":"a","text":"repaired"}]',
    },
    expected: [
      {
        id: "a",
        text: "repaired",
      },
    ],
  },
  {
    name: "conflicting duplicate",
    input: {
      json: '[{"id":"a","text":"one"},{"id":"a","text":"two"}]',
    },
    error: "Conflicting source",
  },
] satisfies Scenario<Input>[];
