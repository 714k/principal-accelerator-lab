import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline danger",
    input: {
      version: 2,
      variant: "danger",
      label: "Delete",
    },
    expected: '<button type="button" data-variant="danger">Delete</button>',
  },
  {
    name: "old consumer rejects danger",
    input: {
      version: 1,
      variant: "danger",
      label: "Delete",
    },
    error: "variant",
  },
  {
    name: "recovery primary",
    input: {
      version: 1,
      variant: "primary",
      label: "Delete",
    },
    expected: '<button type="button" data-variant="primary">Delete</button>',
  },
  {
    name: "text escaping",
    input: {
      version: 2,
      variant: "danger",
      label: "<b>&",
    },
    expected:
      '<button type="button" data-variant="danger">&lt;b&gt;&amp;</button>',
  },
] satisfies Scenario<Input>[];
