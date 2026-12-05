import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline integration",
    input: {
      label: "Open Billing",
      payload: {
        path: "/billing",
      },
    },
    expected: {
      unitPass: true,
      integrationPass: true,
      route: "/billing",
    },
  },
  {
    name: "unit green integration broken",
    input: {
      label: "Open Billing",
      payload: {
        url: "/billing",
      },
    },
    expected: {
      unitPass: true,
      integrationPass: false,
      route: null,
    },
  },
  {
    name: "recovery bridge payload",
    input: {
      label: "Open Billing",
      payload: {
        url: "/billing",
        path: "/billing",
      },
    },
    expected: {
      unitPass: true,
      integrationPass: true,
      route: "/billing",
    },
  },
  {
    name: "missing label",
    input: {
      label: "",
      payload: {
        path: "/billing",
      },
    },
    expected: {
      unitPass: false,
      integrationPass: true,
      route: "/billing",
    },
  },
] satisfies Scenario<Input>[];
